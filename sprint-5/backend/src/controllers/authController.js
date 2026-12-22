import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  validateRegister,
  validateLogin,
  validateChangePassword,
} from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  findByIdWithPassword,
  updateUserPassword,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function register(req, res) {
  const uploadedAvatar = req.file ? `avatars/${req.file.filename}` : null;

  try {
    const error = validateRegister(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    // Profile picture is mandatory for normal user registration
    if (!uploadedAvatar) {
      throw new AppError("Profile picture is required for user registration", 400);
    }

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const existing = await findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await createUser(name, email, passwordHash, "user", uploadedAvatar);
    res.status(201).json({ message: "Registered successfully", user });
  } catch (err) {
    if (uploadedAvatar) {
      await removeUpload(uploadedAvatar);
    }
    throw err;
  }
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_path: user.avatar_path,
      created_at: user.created_at,
    },
  });
}

export function me(req, res) {
  res.json({ user: req.user });
}

export async function changePassword(req, res) {
  const error = validateChangePassword(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const user = await findByIdWithPassword(req.userId);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  const matches = await bcrypt.compare(
    req.body.currentPassword,
    user.password_hash,
  );
  if (!matches) {
    throw new AppError("Current password is incorrect", 401);
  }

  const newHash = await bcrypt.hash(req.body.newPassword, 10);
  await updateUserPassword(user.id, newHash);
  res.json({ message: "Password changed successfully" });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}
