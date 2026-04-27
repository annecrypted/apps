import sql from "@/app/api/utils/sql";

/**
 * GET /api/subscribers/[id]
 * Get a single subscriber by ID with full details
 */
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      SELECT 
        s.*,
        st.name as tier_name,
        st.monthly_price_cents as tier_price,
        st.billing_frequency
      FROM subscribers s
      LEFT JOIN subscription_tiers st ON s.tier_id = st.id
      WHERE s.id = ${id}
    `;

    if (result.length === 0) {
      return Response.json({ error: "subscriber not found" }, { status: 404 });
    }

    // Get subscriber's shipment history
    const shipments = await sql`
      SELECT 
        sh.*,
        d.title as drop_title,
        d.month as drop_month
      FROM shipments sh
      LEFT JOIN drops d ON sh.drop_id = d.id
      WHERE sh.subscriber_id = ${id}
      ORDER BY sh.created_at DESC
      LIMIT 50
    `;

    // Get subscriber activity
    const activity = await sql`
      SELECT *
      FROM subscriber_activity
      WHERE subscriber_id = ${id}
      ORDER BY created_at DESC
      LIMIT 20
    `;

    return Response.json({
      subscriber: result[0],
      shipments,
      activity,
    });
  } catch (error) {
    console.error("Error fetching subscriber:", error);
    return Response.json(
      { error: "failed to fetch subscriber" },
      { status: 500 },
    );
  }
}

/**
 * PATCH /api/subscribers/[id]
 * Update subscriber fields
 * All fields are optional except ID
 */
export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramIndex = 1;

    const allowedFields = [
      "full_name",
      "email",
      "phone",
      "address_line1",
      "address_line2",
      "city",
      "state_province",
      "postal_code",
      "country",
      "tier_id",
      "subscription_status",
      "billing_status",
      "discreet_packaging",
      "notes",
      "tags",
      "engagement_score",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates.push(`${field} = $${paramIndex}`);
        values.push(body[field]);
        paramIndex++;
      }
    }

    if (updates.length === 0) {
      return Response.json({ error: "no fields to update" }, { status: 400 });
    }

    // Always update updated_at
    updates.push(`updated_at = NOW()`);

    const queryText = `
      UPDATE subscribers 
      SET ${updates.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING *
    `;
    values.push(id);

    const result = await sql(queryText, values);

    if (result.length === 0) {
      return Response.json({ error: "subscriber not found" }, { status: 404 });
    }

    // Log activity if status changed
    if (body.subscription_status) {
      await sql`
        INSERT INTO subscriber_activity (subscriber_id, creator_id, activity_type, details)
        VALUES (${id}, ${result[0].creator_id}, 'status_changed', ${`changed to ${body.subscription_status}`})
      `;
    }

    return Response.json({ subscriber: result[0] });
  } catch (error) {
    console.error("Error updating subscriber:", error);
    return Response.json(
      { error: "failed to update subscriber" },
      { status: 500 },
    );
  }
}

/**
 * DELETE /api/subscribers/[id]
 * Delete a subscriber (soft delete by setting status to cancelled)
 */
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      UPDATE subscribers
      SET 
        subscription_status = 'cancelled',
        cancellation_date = NOW(),
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json({ error: "subscriber not found" }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deleting subscriber:", error);
    return Response.json(
      { error: "failed to delete subscriber" },
      { status: 500 },
    );
  }
}
