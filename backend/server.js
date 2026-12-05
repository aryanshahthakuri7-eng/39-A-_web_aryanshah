import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import studentsRoutes from "./src/routes/studentRoute.js";
import authRoutes from "./src/routes/authRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import occasionRoutes from "./src/routes/occasionRoutes.js";
import giftRoutes from "./src/routes/giftRoutes.js";
import collectionRoutes from "./src/routes/collectionRoutes.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import pool from "./src/config/db.js";
import { requireAuth, requireAdmin } from "./src/middleware/authMiddleware.js";
import {
  initializeGiftGenieSchema,
  seedGiftGenieCatalog,
  ensureSeedAdmin,
} from "./src/utils/seedGiftGenie.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "GiftGenie Backend (39AWEB)",
    version: "v1.2.0",
  });
});

app.get("/api/admin/dashboard", requireAuth, requireAdmin, async (req, res) => {
  const [gifts, categories, occasions, collections, users] = await Promise.all([
    pool.query("SELECT COUNT(*)::int AS count FROM gifts"),
    pool.query("SELECT COUNT(*)::int AS count FROM categories"),
    pool.query("SELECT COUNT(*)::int AS count FROM occasions"),
    pool.query("SELECT COUNT(*)::int AS count FROM collections"),
    pool.query("SELECT COUNT(*)::int AS count FROM users"),
  ]);

  res.json({
    totals: {
      gifts: gifts.rows[0].count,
      categories: categories.rows[0].count,
      occasions: occasions.rows[0].count,
      collections: collections.rows[0].count,
      users: users.rows[0].count,
    },
  });
});

app.use("/api/students", studentsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/occasions", occasionRoutes);
app.use("/api/gifts", giftRoutes);
app.use("/api/collections", collectionRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await ensureDatabase();
    await testConnection();
    await initializeGiftGenieSchema();
    await seedGiftGenieCatalog();
    await ensureSeedAdmin();
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server", error);
    process.exitCode = 1;
  }
}

start();
