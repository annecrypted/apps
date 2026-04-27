import sql from "@/app/api/utils/sql";

/**
 * GET /api/dashboard/metrics
 * Returns key dashboard metrics for the creator
 * This aggregates data from multiple tables to provide a real-time snapshot
 */
export async function GET(request) {
  try {
    // For demo purposes, using the first creator
    // In production, this would use the authenticated user's creator_id
    const creatorResult = await sql`
      SELECT id FROM creators LIMIT 1
    `;

    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }

    const creatorId = creatorResult[0].id;

    // Get active subscriber count
    const subscriberCountResult = await sql`
      SELECT COUNT(*) as count 
      FROM subscribers 
      WHERE creator_id = ${creatorId} 
      AND subscription_status = 'active'
    `;

    // Calculate Monthly Recurring Revenue
    const mrrResult = await sql`
      SELECT 
        COALESCE(SUM(st.monthly_price_cents), 0) as mrr_cents
      FROM subscribers s
      LEFT JOIN subscription_tiers st ON s.tier_id = st.id
      WHERE s.creator_id = ${creatorId}
      AND s.subscription_status = 'active'
    `;

    // Get pending shipments
    const pendingShipmentsResult = await sql`
      SELECT COUNT(*) as count
      FROM shipments
      WHERE creator_id = ${creatorId}
      AND packing_status IN ('unpacked', 'packing')
    `;

    // Calculate churn rate (cancelled in last 30 days / total active 30 days ago)
    const churnResult = await sql`
      SELECT 
        COUNT(CASE WHEN subscription_status = 'cancelled' 
          AND cancellation_date > NOW() - INTERVAL '30 days' THEN 1 END) as cancelled,
        COUNT(CASE WHEN signup_date < NOW() - INTERVAL '30 days' THEN 1 END) as total_30_days_ago
      FROM subscribers
      WHERE creator_id = ${creatorId}
    `;

    const churnRate =
      churnResult[0].total_30_days_ago > 0
        ? (
            (churnResult[0].cancelled / churnResult[0].total_30_days_ago) *
            100
          ).toFixed(1)
        : 0;

    // New subscribers this month
    const newSubscribersResult = await sql`
      SELECT COUNT(*) as count
      FROM subscribers
      WHERE creator_id = ${creatorId}
      AND signup_date >= DATE_TRUNC('month', NOW())
    `;

    // Failed payments
    const failedPaymentsResult = await sql`
      SELECT COUNT(*) as count
      FROM subscribers
      WHERE creator_id = ${creatorId}
      AND billing_status = 'failed'
    `;

    // Address changes pending (subscribers with missing or incomplete addresses)
    const addressChangesResult = await sql`
      SELECT COUNT(*) as count
      FROM subscribers
      WHERE creator_id = ${creatorId}
      AND subscription_status = 'active'
      AND (address_line1 IS NULL OR city IS NULL OR postal_code IS NULL)
    `;

    // Upcoming renewals (next 7 days)
    const upcomingRenewalsResult = await sql`
      SELECT COUNT(*) as count
      FROM subscribers
      WHERE creator_id = ${creatorId}
      AND subscription_status = 'active'
      AND renewal_date BETWEEN NOW() AND NOW() + INTERVAL '7 days'
    `;

    return Response.json({
      activeSubscribers: parseInt(subscriberCountResult[0].count),
      mrrCents: parseInt(mrrResult[0].mrr_cents),
      pendingShipments: parseInt(pendingShipmentsResult[0].count),
      churnRate: parseFloat(churnRate),
      newSubscribers: parseInt(newSubscribersResult[0].count),
      failedPayments: parseInt(failedPaymentsResult[0].count),
      addressChangesPending: parseInt(addressChangesResult[0].count),
      upcomingRenewals: parseInt(upcomingRenewalsResult[0].count),
    });
  } catch (error) {
    console.error("Error fetching dashboard metrics:", error);
    return Response.json({ error: "failed to fetch metrics" }, { status: 500 });
  }
}
