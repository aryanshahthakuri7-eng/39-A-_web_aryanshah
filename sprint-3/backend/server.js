import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, ".env") });
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import { initDb } from "./src/config/initDb.js";
import { logger } from "./src/middleware/logger.js";
import { protect, requireAdmin } from "./src/middleware/authMiddleware.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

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

// Authentication routes
app.use("/api/auth", authRoutes);

// Example protected & admin-only middleware test endpoints
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user,
    sampleGifts: [
      { id: 1, name: "Wireless Noise-Canceling Headphones", category: "Technology", price: "Rs. 4,500" },
      { id: 2, name: "Classic Bestseller Novel Collection", category: "Books", price: "Rs. 1,500" },
      { id: 3, name: "Waterproof Travel Backpack", category: "Travel", price: "Rs. 2,800" },
    ],
  });
});

app.get("/api/admin/check", protect, requireAdmin, (req, res) => {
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
