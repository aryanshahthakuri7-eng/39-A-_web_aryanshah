import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

/**
 * Protects private routes by verifying the JWT from the httpOnly cookie
 * (or Authorization Bearer header) and attaching req.userId and req.user.
 */
export async function protect(req, res, next) {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;
  const token = req.cookies?.[COOKIE_NAME] || bearer;

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  const user = await findById(decoded.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  req.userId = decoded.id;
  req.user = user;
  next();
}

/**
 * Restricts route access to admin users only.
 */
export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    throw new AppError("Admin access required", 403);
  }
  next();
}
