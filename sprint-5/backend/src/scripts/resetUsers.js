import pool from "../config/db.js";
import { initDb } from "../config/initDb.js";

try {
  await pool.query(
    "DROP TABLE IF EXISTS collection_gifts, collections, recipients, users CASCADE",
  );
  await initDb();
  console.log(
    "Users, collections, and recipients reset. Default admin (admin@giftgenie.com / Admin@123) ready.",
  );
} finally {
  await pool.end();
}
