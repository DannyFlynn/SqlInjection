import pool from "../../../lib/db";
import crypto from "crypto";

export async function GET(request) {
  console.log("GET request received");
  return Response.json({
    message: "GET request received successfully",
  });
}

export async function POST(request) {
  const { username, password } = await request.json();
  
  /*sql injection input vulnerability*/
  const query = `SELECT username, password, post FROM users WHERE username = '${username}'`;
  const [rows] = await pool.query(query);
  


  if (rows.length === 0) {
  return Response.json({ message: "User not found" }, { status: 404 });
}



    return Response.json({
  user: rows[0],
});
console.log(rows[0]);



}
