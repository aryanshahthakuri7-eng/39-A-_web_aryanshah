import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";

/**
 * Middleware that verifies the JWT from the auth cookie (or Bearer header)
 * and attaches req.userId and req.user.
 */
export async function protect(req, res, next) {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;
  const token = req.cookies?.[COOKIE_NAME] || bearer;

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  const user = await findById(payload.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  req.userId = payload.id;
  req.user = user;
  next();
}

export const requireAuth = protect;

/**
 * Middleware that ensures the authenticated user has admin role.
 */
export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    throw new AppError("Admin access required", 403);
  }
  next();
}
