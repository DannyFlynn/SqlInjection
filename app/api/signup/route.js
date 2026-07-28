import pool from "../../../lib/db";
import crypto from "crypto";



export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return Response.json({ message: "Username and password required" }, { status: 400 });
    }

    // Check if username already exists (parameterized to avoid SQL injection)
    const [rows] = await pool.query("SELECT 1 FROM users WHERE username = ?", [username]);

    if (rows.length > 0) {
      return Response.json({ message: "Username already taken" }, { status: 409 });
    }

    // Username is free -> create account. Hash password with salt using scrypt.
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    const storedValue = `${salt}:${derived}`;

    await pool.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, storedValue]);

    return Response.json({ message: "User created. Please login." }, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ message: "Server error" }, { status: 500 });
  }
}
