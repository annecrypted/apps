import sql from "@/app/api/utils/sql";

/**
 * GET /api/tiers
 * List all subscription tiers for the creator
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get("include_archived") === "true";

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    let tiers;
    if (includeArchived) {
      tiers = await sql`
        SELECT 
          st.*,
          COUNT(s.id) as member_count,
          COALESCE(SUM(st.monthly_price_cents), 0) as total_mrr
        FROM subscription_tiers st
        LEFT JOIN subscribers s ON st.id = s.tier_id AND s.subscription_status = 'active'
        WHERE st.creator_id = ${creatorId}
        GROUP BY st.id
        ORDER BY st.display_order ASC, st.created_at ASC
      `;
    } else {
      tiers = await sql`
        SELECT 
          st.*,
          COUNT(s.id) as member_count,
          COALESCE(SUM(st.monthly_price_cents), 0) as total_mrr
        FROM subscription_tiers st
        LEFT JOIN subscribers s ON st.id = s.tier_id AND s.subscription_status = 'active'
        WHERE st.creator_id = ${creatorId}
        AND st.is_archived = false
        GROUP BY st.id
        ORDER BY st.display_order ASC, st.created_at ASC
      `;
    }

    return Response.json({ tiers });
  } catch (error) {
    console.error("Error fetching tiers:", error);
    return Response.json({ error: "failed to fetch tiers" }, { status: 500 });
  }
}

/**
 * POST /api/tiers
 * Create a new subscription tier
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      monthlyPriceCents,
      yearlyPriceCents,
      billingFrequency,
      shipmentFrequency,
      includedItems,
      benefitsDescription,
      maxMembers,
      waitlistEnabled,
      isFeatured,
    } = body;

    // Validation
    if (!name || !monthlyPriceCents) {
      return Response.json(
        { error: "name and monthly price are required" },
        { status: 400 },
      );
    }

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    // Get max display order and increment
    const orderResult = await sql`
      SELECT COALESCE(MAX(display_order), 0) as max_order
      FROM subscription_tiers
      WHERE creator_id = ${creatorId}
    `;
    const displayOrder = orderResult[0].max_order + 1;

    const result = await sql`
      INSERT INTO subscription_tiers (
        creator_id,
        name,
        description,
        monthly_price_cents,
        yearly_price_cents,
        billing_frequency,
        shipment_frequency,
        included_items,
        benefits_description,
        max_members,
        waitlist_enabled,
        is_featured,
        display_order
      ) VALUES (
        ${creatorId},
        ${name},
        ${description || null},
        ${monthlyPriceCents},
        ${yearlyPriceCents || null},
        ${billingFrequency || "monthly"},
        ${shipmentFrequency || "monthly"},
        ${includedItems || null},
        ${benefitsDescription || null},
        ${maxMembers || null},
        ${waitlistEnabled || false},
        ${isFeatured || false},
        ${displayOrder}
      )
      RETURNING *
    `;

    return Response.json({ tier: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating tier:", error);
    return Response.json({ error: "failed to create tier" }, { status: 500 });
  }
}
