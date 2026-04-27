import sql from "@/app/api/utils/sql";

/**
 * GET /api/activity
 * Get recent subscriber activity for the dashboard
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "20");

    // Get first creator for demo
    const creatorResult = await sql`SELECT id FROM creators LIMIT 1`;
    if (creatorResult.length === 0) {
      return Response.json({ error: "no creator found" }, { status: 404 });
    }
    const creatorId = creatorResult[0].id;

    const activity = await sql`
      SELECT 
        sa.*,
        s.full_name as subscriber_name,
        s.email as subscriber_email
      FROM subscriber_activity sa
      LEFT JOIN subscribers s ON sa.subscriber_id = s.id
      WHERE sa.creator_id = ${creatorId}
      ORDER BY sa.created_at DESC
      LIMIT ${limit}
    `;

    return Response.json({ activity });
  } catch (error) {
    console.error("Error fetching activity:", error);
    return Response.json(
      { error: "failed to fetch activity" },
      { status: 500 },
    );
  }
}
