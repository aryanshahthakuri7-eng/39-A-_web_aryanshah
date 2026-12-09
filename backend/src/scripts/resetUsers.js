import pool from "../config/db.js";
import { createUsersTable } from "../models/userModel.js";

try {
  await pool.query("DROP TABLE IF EXISTS users CASCADE");
  await createUsersTable();
  console.log("users table reset and ready.");
} finally {
  await pool.end();
}
