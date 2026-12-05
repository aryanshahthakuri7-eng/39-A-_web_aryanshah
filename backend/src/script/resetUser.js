import pool from "../config/db.js";
import { initializeGiftGenieSchema } from "../utils/seedGiftGenie.js";

try {
  await pool.query("DROP TABLE IF EXISTS collection_gifts, collections, users CASCADE");
  await initializeGiftGenieSchema();
  console.log("Users and collections tables have been reset.");
} finally {
  await pool.end();
}
