import { cookies } from "next/headers";
import pool from "@/lib/db";

export async function GET() {

  // Get cookies sent from the browser
  const cookieStore = await cookies();

  const sessionCookie = cookieStore.get("session");


  // No session cookie
  if (!sessionCookie) {
    return Response.json(
      { authenticated: false },
      { status: 401 }
    );
  }


  // Check session exists in database
  const [rows] = await pool.query(
    `
    SELECT user_id
    FROM sessions
    WHERE id = ?
    AND expires_at > NOW()
    `,
    [sessionCookie.value]
  );


  // Invalid or expired session
  if (rows.length === 0) {
    return Response.json(
      { authenticated: false },
      { status: 401 }
    );
  }


  // Valid session
  return Response.json({
    authenticated: true,
    userId: rows[0].user_id
  });
}