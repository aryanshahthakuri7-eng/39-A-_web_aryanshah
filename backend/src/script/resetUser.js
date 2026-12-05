import pool from "../config/db.js";
import { createUsersTable } from "../models/userModel.js";

try {
  await pool.query("DROP TABLE IF EXISTS users CASCADE");
  await createUsersTable();
  console.log("Users table has been reset.");
} finally {
  await pool.end();
}
