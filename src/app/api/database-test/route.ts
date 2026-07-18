import db from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT DATABASE() AS databaseName");

    return Response.json({
      success: true,
      message: "Forbindelsen til MySQL virker",
      result: rows,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Kunne ikke forbinde til MySQL",
      },
      { status: 500 }
    );
  }
}