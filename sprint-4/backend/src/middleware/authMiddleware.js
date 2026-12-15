import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

/**
 * Authentication middleware: verifies the JWT from the httpOnly cookie
 * (or Authorization Bearer header) and attaches req.userId and req.user.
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
 * RBAC middleware factory: restricts route access to specified roles.
 * Example: authorizeRoles("admin")
 */
export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      throw new AppError("Not logged in", 401);
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(
        `Access denied for role '${req.user.role}'. Required: ${allowedRoles.join(", ")}`,
        403,
      );
    }
    next();
  };
}

export const requireAdmin = authorizeRoles("admin");
