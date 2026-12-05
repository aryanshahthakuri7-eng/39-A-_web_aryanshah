import "dotenv/config";
import pool from "../config/db.js";
import {
  initializeGiftGenieSchema,
  seedGiftGenieCatalog,
  ensureSeedAdmin,
} from "../utils/seedGiftGenie.js";

try {
  await initializeGiftGenieSchema();
  await seedGiftGenieCatalog();
  await ensureSeedAdmin();
  console.log("GiftGenie categories, occasions, gifts, and admin user seeded successfully.");
} finally {
  await pool.end();
}
