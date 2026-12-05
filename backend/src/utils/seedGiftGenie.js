import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { createUsersTable, findByEmail, createUser } from "../models/userModel.js";
import { createCategoriesTable } from "../models/categoryModel.js";
import { createOccasionsTable } from "../models/occasionModel.js";
import { createGiftsTable } from "../models/giftModel.js";
import {
  createCollectionsTable,
  createCollectionGiftsTable,
} from "../models/collectionModel.js";

const CATEGORIES = [
  "Technology",
  "Fitness",
  "Books",
  "Fashion",
  "Travel",
  "Music",
  "Art",
  "Food",
  "Gaming",
];

const OCCASIONS = [
  "Birthday",
  "Anniversary",
  "Graduation",
  "Wedding",
  "Celebration",
  "Just Because",
];

const SAMPLE_GIFTS = [
  ["Wireless Noise-Canceling Headphones", "Premium active noise-canceling headphones with 30-hour battery life and studio quality sound.", 4500, "headphones.jpg", "Technology", "Birthday", "Partner", "Technology"],
  ["Smart Fitness Watch", "Water-resistant smartwatch with heart rate monitor, GPS tracking, and OLED touch display.", 6000, "smartwatch.jpg", "Technology", "Graduation", "Partner", "Technology"],
  ["Classic Bestseller Novel Collection", "Hardcover boxed set of award-winning fiction books for avid readers.", 1500, "novels.jpg", "Books", "Just Because", "Friend", "Books"],
  ["Ergonomic Fitness Tracker Band", "Lightweight fitness band featuring sleep analysis and multi-sport activity tracking.", 3500, "fitband.jpg", "Fitness", "Birthday", "Friend", "Fitness"],
  ["Waterproof Travel Backpack", "Durable 35L waterproof backpack with dedicated laptop compartment and anti-theft pocket.", 2800, "backpack.jpg", "Travel", "Graduation", "Colleague", "Travel"],
  ["Portable Bluetooth Speaker", "Compact wireless speaker with deep bass and IPX7 waterproof rating.", 3000, "speaker.jpg", "Music", "Celebration", "Partner", "Music"],
  ["RGB Ergonomic Gaming Mouse", "High-precision optical gaming mouse with customizable DPI levels and RGB lighting.", 2500, "mouse.jpg", "Gaming", "Birthday", "Friend", "Gaming"],
  ["Genuine Leather Bifold Wallet", "Handcrafted RFID-blocking genuine leather wallet with elegant gift packaging.", 2000, "wallet.jpg", "Fashion", "Anniversary", "Colleague", "Fashion"],
  ["Professional Sketching Kit", "Complete 34-piece drawing and sketching set including graphite, charcoal, and sketchbook.", 1800, "sketchkit.jpg", "Art", "Just Because", "Family", "Art"],
  ["Gourmet Coffee Sampler Set", "Selection of freshly roasted artisan coffee beans with stainless steel French press.", 2200, "coffee.jpg", "Food", "Celebration", "Colleague", "Food"],
  ["Insulated Vacuum Stainless Travel Mug", "Double-wall vacuum insulated flask that keeps beverages hot for 12 hours or cold for 24 hours.", 1500, "travelmug.jpg", "Travel", "Just Because", "Colleague", "Travel"],
  ["Luxury Perfume Gift Set", "Set of 3 signature long-lasting fragrances presented in a velvet gift box.", 4000, "perfume.jpg", "Fashion", "Anniversary", "Partner", "Fashion"],
  ["LED Adjustable Architect Desk Lamp", "Dimmable eye-caring LED desk lamp with wireless charging pad built into the base.", 2500, "desklamp.jpg", "Technology", "Graduation", "Colleague", "Technology"],
  ["Motivator Hydration Water Bottle", "BPA-free 1-liter time marked water bottle for daily hydration tracking.", 1200, "waterbottle.jpg", "Fitness", "Birthday", "Friend", "Fitness"],
  ["Deluxe Acrylic Painting Art Supply Set", "Complete art kit with wooden tabletop easel, acrylic paints, canvas boards, and brushes.", 2000, "artset.jpg", "Art", "Wedding", "Family", "Art"],
  ["Acoustic Guitar Beginner Starter Pack", "Full-size acoustic guitar with gig bag, digital tuner, picks, and spare strings.", 5500, "guitar.jpg", "Music", "Birthday", "Family", "Music"],
];

export async function initializeGiftGenieSchema() {
  await createUsersTable();
  await createCategoriesTable();
  await createOccasionsTable();
  await createGiftsTable();
  await createCollectionsTable();
  await createCollectionGiftsTable();
}

export async function seedGiftGenieCatalog() {
  for (const name of CATEGORIES) {
    await pool.query(
      "INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
      [name],
    );
  }
  for (const name of OCCASIONS) {
    await pool.query(
      "INSERT INTO occasions (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
      [name],
    );
  }

  const countRes = await pool.query("SELECT COUNT(*)::int AS count FROM gifts");
  if (countRes.rows[0].count === 0) {
    const catRows = (await pool.query("SELECT id, name FROM categories")).rows;
    const occRows = (await pool.query("SELECT id, name FROM occasions")).rows;
    const catMap = Object.fromEntries(catRows.map((r) => [r.name, r.id]));
    const occMap = Object.fromEntries(occRows.map((r) => [r.name, r.id]));

    for (const [name, desc, price, image, catName, occName, recipient, interest] of SAMPLE_GIFTS) {
      await pool.query(
        `INSERT INTO gifts (name, description, price, image, category_id, occasion_id, recipient, interest)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [name, desc, price, image, catMap[catName], occMap[occName], recipient, interest],
      );
    }
  }
}

export async function ensureSeedAdmin() {
  const existingAdmin = await findByEmail("admin@giftgenie.com");
  if (!existingAdmin) {
    const adminHash = await bcrypt.hash("Admin@123", 10);
    await createUser("System Admin", "admin@giftgenie.com", adminHash, "admin");
  }
}
