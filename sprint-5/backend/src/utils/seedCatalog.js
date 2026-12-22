import pool from "../config/db.js";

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
  ["Wireless Noise-Canceling Headphones", "Premium active noise-canceling headphones with 30-hour battery life and studio quality sound.", 4500, "gifts/headphones.jpg", "Technology", "Birthday", "Partner", "Technology"],
  ["Smart Fitness Watch", "Water-resistant smartwatch with heart rate monitor, GPS tracking, and OLED touch display.", 6000, "gifts/smartwatch.jpg", "Technology", "Graduation", "Partner", "Technology"],
  ["Classic Bestseller Novel Collection", "Hardcover boxed set of award-winning fiction books for avid readers.", 1500, "gifts/novels.jpg", "Books", "Just Because", "Friend", "Books"],
  ["Ergonomic Fitness Tracker Band", "Lightweight fitness band featuring sleep analysis and multi-sport activity tracking.", 3500, "gifts/fitband.jpg", "Fitness", "Birthday", "Friend", "Fitness"],
  ["Waterproof Travel Backpack", "Durable 35L waterproof backpack with dedicated laptop compartment and anti-theft pocket.", 2800, "gifts/backpack.jpg", "Travel", "Graduation", "Colleague", "Travel"],
  ["Portable Bluetooth Speaker", "Compact wireless speaker with deep bass and IPX7 waterproof rating.", 3000, "gifts/speaker.jpg", "Music", "Celebration", "Partner", "Music"],
  ["RGB Ergonomic Gaming Mouse", "High-precision optical gaming mouse with customizable DPI levels and RGB lighting.", 2500, "gifts/mouse.jpg", "Gaming", "Birthday", "Friend", "Gaming"],
  ["Genuine Leather Bifold Wallet", "Handcrafted RFID-blocking genuine leather wallet with elegant gift packaging.", 2000, "gifts/wallet.jpg", "Fashion", "Anniversary", "Colleague", "Fashion"],
  ["Professional Sketching Kit", "Complete 34-piece drawing and sketching set including graphite, charcoal, and sketchbook.", 1800, "gifts/sketchkit.jpg", "Art", "Just Because", "Family", "Art"],
  ["Gourmet Coffee Sampler Set", "Selection of freshly roasted artisan coffee beans with stainless steel French press.", 2200, "gifts/coffee.jpg", "Food", "Celebration", "Colleague", "Food"],
  ["Insulated Vacuum Stainless Travel Mug", "Double-wall vacuum insulated flask that keeps beverages hot for 12 hours or cold for 24 hours.", 1500, "gifts/travelmug.jpg", "Travel", "Just Because", "Colleague", "Travel"],
  ["Luxury Perfume Gift Set", "Set of 3 signature long-lasting fragrances presented in a velvet gift box.", 4000, "gifts/perfume.jpg", "Fashion", "Anniversary", "Partner", "Fashion"],
  ["LED Adjustable Architect Desk Lamp", "Dimmable eye-caring LED desk lamp with wireless charging pad built into the base.", 2500, "gifts/desklamp.jpg", "Technology", "Graduation", "Colleague", "Technology"],
  ["Motivator Hydration Water Bottle", "BPA-free 1-liter time marked water bottle for daily hydration tracking.", 1200, "gifts/waterbottle.jpg", "Fitness", "Birthday", "Friend", "Fitness"],
  ["Deluxe Acrylic Painting Art Supply Set", "Complete art kit with wooden tabletop easel, acrylic paints, canvas boards, and brushes.", 2000, "gifts/artset.jpg", "Art", "Wedding", "Family", "Art"],
  ["Acoustic Guitar Beginner Starter Pack", "Full-size acoustic guitar with gig bag, digital tuner, picks, and spare strings.", 5500, "gifts/guitar.jpg", "Music", "Birthday", "Family", "Music"],
];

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

  // Normalize any legacy bare image names (e.g. "headphones.jpg") to "gifts/headphones.jpg"
  await pool.query(
    `UPDATE gifts
     SET image = 'gifts/' || image
     WHERE image NOT LIKE 'gifts/%'`,
  );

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
