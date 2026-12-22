import { AppError } from "../utils/AppError.js";
import {
  findAllUsers,
  findById,
  updateUserRole,
  deleteUserById,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function listUsers(req, res) {
  const users = await findAllUsers();
  res.json({ users });
}

export async function changeUserRole(req, res) {
  const id = Number(req.params.id);
  const role = typeof req.body?.role === "string" ? req.body.role.trim() : "";

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid user ID", 400);
  }
  if (!["user", "admin"].includes(role)) {
    throw new AppError("Role must be either 'user' or 'admin'", 400);
  }
  if (id === req.user.id && role !== "admin") {
    throw new AppError("You cannot remove your own admin role", 400);
  }

  const updated = await updateUserRole(id, role);
  if (!updated) {
    throw new AppError("User not found", 404);
  }

  res.json({
    message: "User role updated successfully",
    user: updated,
  });
}

export async function removeUser(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid user ID", 400);
  }
  if (id === req.user.id) {
    throw new AppError("You cannot delete your own account from admin panel", 400);
  }

  const target = await findById(id);
  if (!target) {
    throw new AppError("User not found", 404);
  }

  const deleted = await deleteUserById(id);
  await removeUpload(deleted.avatar_path);

  res.json({
    message: "User deleted successfully",
    user: deleted,
  });
}
