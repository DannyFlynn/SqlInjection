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
  

  /*sql injection paretized input vulnerability Fix*/
  // const query = `SELECT username, password FROM users WHERE username = ? AND password = ?`;
  // const [rows] = await pool.query(query, [username, password]);

  if (rows.length === 0) {
  return Response.json({ message: "User not found" }, { status: 404 });
}

//hashingpassword

// const stored = rows[0].password;           // expected format: "salt:hexhash"
//   const [salt, storedHex] = stored.split(":");
//   if (!salt || !storedHex) return Response.json({ message: "Bad stored hash" }, { status: 500 });

//   // async scrypt wrapped in a Promise
//   const derivedBuf = await new Promise((resolve, reject) => {
//     crypto.scrypt(password, salt, 64, (err, derivedKey) => {
//       if (err) reject(err);
//       else resolve(derivedKey);
//     });
//   });

//     const storedBuf = Buffer.from(storedHex, "hex");
//   if (storedBuf.length !== derivedBuf.length) {
//     return Response.json({ message: "Invalid credentials" }, { status: 401 });
//   }

//   const match = crypto.timingSafeEqual(derivedBuf, storedBuf);
//   if (match) return Response.json({ message: "Login successful", username }, { status: 200 });
//   return Response.json({ message: "Invalid credentials" }, { status: 401 });
//   //
// //


    return Response.json({
  user: rows[0],
});
console.log(rows[0]);

//     return Response.json({
//   user: rows,
// });

}
