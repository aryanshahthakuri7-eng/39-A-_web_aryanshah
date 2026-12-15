import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import occasionRoutes from "./src/routes/occasionRoutes.js";
import giftRoutes from "./src/routes/giftRoutes.js";
import collectionRoutes from "./src/routes/collectionRoutes.js";
import pool from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import { logger } from "./src/middleware/logger.js";
import { protect, authorizeRoles } from "./src/middleware/authMiddleware.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 8000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Core middleware
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", CLIENT_URL);
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json());
app.use(cookieParser());
app.use(logger);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    project: "GiftGenie",
    message: "GiftGenie backend is healthy",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/occasions", occasionRoutes);
app.use("/api/gifts", giftRoutes);
app.use("/api/collections", collectionRoutes);

// Protected & RBAC routes
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

app.get("/api/admin/dashboard", protect, authorizeRoles("admin"), async (req, res) => {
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

app.get("/api/admin/check", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    message: "Admin access granted",
    user: req.user,
  });
});

// Fallback 404 & global error handler middleware
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`GiftGenie server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exitCode = 1;
  }
}

start();
