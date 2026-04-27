import sql from "@/app/api/utils/sql";

/**
 * GET /api/subscribers
 * List all subscribers with optional filtering
 * Supports filters: status, tier, search, tags
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const tierId = searchParams.get("tier_id");
    const search = searchParams.get("search");
    const tag = searchParams.get("tag");

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    // Build dynamic query
    let queryText = `
      SELECT 
        s.*,
        st.name as tier_name,
        st.monthly_price_cents as tier_price
      FROM subscribers s
      LEFT JOIN subscription_tiers st ON s.tier_id = st.id
      WHERE s.creator_id = $1
    `;

    const params = [creatorId];
    let paramIndex = 2;

    if (status) {
      queryText += ` AND s.subscription_status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (tierId) {
      queryText += ` AND s.tier_id = $${paramIndex}`;
      params.push(tierId);
      paramIndex++;
    }

    if (search) {
      queryText += ` AND (
        LOWER(s.full_name) LIKE LOWER($${paramIndex}) OR
        LOWER(s.email) LIKE LOWER($${paramIndex + 1})
      )`;
      params.push(`%${search}%`, `%${search}%`);
      paramIndex += 2;
    }

    if (tag) {
      queryText += ` AND $${paramIndex} = ANY(s.tags)`;
      params.push(tag);
      paramIndex++;
    }

    queryText += ` ORDER BY s.signup_date DESC LIMIT 100`;

    const subscribers = await sql(queryText, params);

    return Response.json({ subscribers });
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return Response.json(
      { error: "failed to fetch subscribers" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/subscribers
 * Create a new subscriber
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      addressLine1,
      addressLine2,
      city,
      stateProvince,
      postalCode,
      country,
      tierId,
      discreetPackaging,
      tags,
    } = body;

    // Validation
    if (!fullName || !email) {
      return Response.json(
        { error: "full name and email are required" },
        { status: 400 },
      );
    }

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    // Set renewal date to 30 days from now
    const renewalDate = new Date();
    renewalDate.setDate(renewalDate.getDate() + 30);

    const result = await sql`
      INSERT INTO subscribers (
        creator_id,
        tier_id,
        full_name,
        email,
        phone,
        address_line1,
        address_line2,
        city,
        state_province,
        postal_code,
        country,
        discreet_packaging,
        tags,
        renewal_date
      ) VALUES (
        ${creatorId},
        ${tierId || null},
        ${fullName},
        ${email},
        ${phone || null},
        ${addressLine1 || null},
        ${addressLine2 || null},
        ${city || null},
        ${stateProvince || null},
        ${postalCode || null},
        ${country || null},
        ${discreetPackaging || false},
        ${tags || []},
        ${renewalDate.toISOString()}
      )
      RETURNING *
    `;

    // Log activity
    await sql`
      INSERT INTO subscriber_activity (subscriber_id, creator_id, activity_type, details)
      VALUES (${result[0].id}, ${creatorId}, 'subscription_started', 'new subscriber added')
    `;

    return Response.json({ subscriber: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating subscriber:", error);
    return Response.json(
      { error: "failed to create subscriber" },
      { status: 500 },
    );
  }
}
