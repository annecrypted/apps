import sql from "@/app/api/utils/sql";

/**
 * GET /api/drops
 * List all drops/campaigns
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    let drops;
    if (status) {
      drops = await sql`
        SELECT 
          d.*,
          COUNT(DISTINCT sh.id) as total_shipments,
          COUNT(DISTINCT CASE WHEN sh.packing_status = 'packed' THEN sh.id END) as packed_count,
          COUNT(DISTINCT CASE WHEN sh.shipping_status = 'delivered' THEN sh.id END) as delivered_count
        FROM drops d
        LEFT JOIN shipments sh ON d.id = sh.drop_id
        WHERE d.creator_id = ${creatorId}
        AND d.status = ${status}
        GROUP BY d.id
        ORDER BY d.estimated_ship_date DESC, d.created_at DESC
      `;
    } else {
      drops = await sql`
        SELECT 
          d.*,
          COUNT(DISTINCT sh.id) as total_shipments,
          COUNT(DISTINCT CASE WHEN sh.packing_status = 'packed' THEN sh.id END) as packed_count,
          COUNT(DISTINCT CASE WHEN sh.shipping_status = 'delivered' THEN sh.id END) as delivered_count
        FROM drops d
        LEFT JOIN shipments sh ON d.id = sh.drop_id
        WHERE d.creator_id = ${creatorId}
        GROUP BY d.id
        ORDER BY d.estimated_ship_date DESC, d.created_at DESC
      `;
    }

    return Response.json({ drops });
  } catch (error) {
    console.error("Error fetching drops:", error);
    return Response.json({ error: "failed to fetch drops" }, { status: 500 });
  }
}

/**
 * POST /api/drops
 * Create a new drop/campaign
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      title,
      month,
      description,
      includedItems,
      shippingNotes,
      estimatedShipDate,
      tierIds,
    } = body;

    // Validation
    if (!title) {
      return Response.json({ error: "title is required" }, { status: 400 });
    }

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    const result = await sql`
      INSERT INTO drops (
        creator_id,
        title,
        month,
        description,
        included_items,
        shipping_notes,
        estimated_ship_date
      ) VALUES (
        ${creatorId},
        ${title},
        ${month || null},
        ${description || null},
        ${includedItems || null},
        ${shippingNotes || null},
        ${estimatedShipDate || null}
      )
      RETURNING *
    `;

    // Link tiers if provided
    if (tierIds && tierIds.length > 0) {
      for (const tierId of tierIds) {
        await sql`
          INSERT INTO drop_tiers (drop_id, tier_id)
          VALUES (${result[0].id}, ${tierId})
        `;
      }

      // Create shipments for all active subscribers in these tiers
      await sql`
        INSERT INTO shipments (drop_id, subscriber_id, creator_id)
        SELECT ${result[0].id}, s.id, ${creatorId}
        FROM subscribers s
        WHERE s.creator_id = ${creatorId}
        AND s.tier_id = ANY(${tierIds})
        AND s.subscription_status = 'active'
      `;
    }

    return Response.json({ drop: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating drop:", error);
    return Response.json({ error: "failed to create drop" }, { status: 500 });
  }
}
