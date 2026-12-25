import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import occasionRoutes from "./src/routes/occasionRoutes.js";
import giftRoutes from "./src/routes/giftRoutes.js";
import collectionRoutes from "./src/routes/collectionRoutes.js";
import recipientRoutes from "./src/routes/recipientRoutes.js";
import adminUserRoutes from "./src/routes/adminUserRoutes.js";
import pool from "./src/config/db.js";
import { UPLOAD_ROOT } from "./src/config/path.js";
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
const FRONTEND_DIST = path.resolve(__dirname, "..", "frontend", "dist");
const FRONTEND_INDEX = path.join(FRONTEND_DIST, "index.html");

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (origin === CLIENT_URL) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

// Core middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin)) {
    res.header("Access-Control-Allow-Origin", origin);
    res.header("Vary", "Origin");
  } else {
    res.header("Access-Control-Allow-Origin", CLIENT_URL);
  }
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
app.use("/uploads", express.static(UPLOAD_ROOT, { maxAge: "1d" }));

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
app.use("/api/profile", protect, profileRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/occasions", occasionRoutes);
app.use("/api/gifts", giftRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/recipients", recipientRoutes);
app.use("/api/admin/users", adminUserRoutes);

// Protected & RBAC routes
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

app.get(
  "/api/admin/dashboard",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    const [gifts, categories, occasions, collections, recipients, users] =
      await Promise.all([
        pool.query("SELECT COUNT(*)::int AS count FROM gifts"),
        pool.query("SELECT COUNT(*)::int AS count FROM categories"),
        pool.query("SELECT COUNT(*)::int AS count FROM occasions"),
        pool.query("SELECT COUNT(*)::int AS count FROM collections"),
        pool.query("SELECT COUNT(*)::int AS count FROM recipients"),
        pool.query("SELECT COUNT(*)::int AS count FROM users"),
      ]);

    res.json({
      totals: {
        gifts: gifts.rows[0].count,
        categories: categories.rows[0].count,
        occasions: occasions.rows[0].count,
        collections: collections.rows[0].count,
        recipients: recipients.rows[0].count,
        users: users.rows[0].count,
      },
    });
  },
);

app.get("/api/admin/check", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    message: "Admin access granted",
    user: req.user,
  });
});

if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.use((req, res, next) => {
    if (
      req.method === "GET" &&
      !req.path.startsWith("/api") &&
      !req.path.startsWith("/uploads") &&
      fs.existsSync(FRONTEND_INDEX)
    ) {
      return res.sendFile(FRONTEND_INDEX);
    }
    next();
  });
}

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
