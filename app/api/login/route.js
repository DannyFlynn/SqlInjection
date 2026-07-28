import pool from "../../../lib/db";
import crypto from "crypto";
import { cookies } from "next/headers";


export async function POST(request) {
  const { username, password } = await request.json();
  

    //sql injection paretized input vulnerability Fix
    const query = `SELECT id, username, password FROM users WHERE username = ?`;
    const [rows] = await pool.query(query, [username]);

  if (rows.length === 0) {
  return Response.json({ message: "User not found" }, { status: 404 });
}

//hashingpassword

const stored = rows[0].password;           // expected format: "salt:hexhash"
  const [salt, storedHex] = stored.split(":");
  if (!salt || !storedHex) return Response.json({ message: "Bad stored hash" }, { status: 500 });

  // async scrypt wrapped in a Promise
  const derivedBuf = await new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });

    const storedBuf = Buffer.from(storedHex, "hex");
  if (storedBuf.length !== derivedBuf.length) {
    return Response.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const match = crypto.timingSafeEqual(derivedBuf, storedBuf);

  if (match){
    const sessionId = crypto.randomUUID();
    const expires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours
    await pool.query(
  `
  INSERT INTO sessions (id, user_id, expires_at)
  VALUES (?, ?, ?)
  `,
  [sessionId, rows[0].id, expires]
);

     // 4. Create cookie
  const cookieStore = await cookies();

  cookieStore.set("session", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24,
    path: "/"
  });

    return Response.json({ message: "Login successful", username }, { status: 200 });

  } 
  return Response.json({ message: "Invalid credentials" }, { status: 401 });
  



    return Response.json({
  user: rows[0],
});


}
