import bcrypt from "bcryptjs";
import { upsertAdmin } from "../models/userModel.js";

export async function ensureSeedUsers() {
  // Admin profile picture is optional (avatar_path = NULL)
  const adminHash = await bcrypt.hash("Admin@123", 10);
  await upsertAdmin("System Admin", "admin@giftgenie.com", adminHash);
}
