import { AppError } from "../utils/AppError.js";
import { setAvatar, updateUserProfile } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export function getProfile(req, res) {
  res.json({ user: req.user });
}

export async function updateProfile(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length < 2 || name.length > 100) {
    throw new AppError("Name must be between 2 and 100 characters", 400);
  }
  const user = await updateUserProfile(req.user.id, name);
  res.json({ message: "Profile updated successfully", user });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;

  try {
    const user = await setAvatar(req.user.id, newPath);
    await removeUpload(oldPath);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  // Profile picture is mandatory for normal users, optional for admins
  if (req.user.role !== "admin") {
    throw new AppError(
      "Profile picture is mandatory for users. Upload a new image to replace it.",
      400,
    );
  }
  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  await removeUpload(oldPath);
  res.json({ message: "Profile picture removed", user });
}
