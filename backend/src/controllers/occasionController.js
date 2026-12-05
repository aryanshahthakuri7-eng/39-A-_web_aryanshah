import { AppError } from "../utils/AppError.js";
import {
  getAllOccasions,
  getOccasionById,
  createOccasion,
  updateOccasion,
  deleteOccasion,
} from "../models/occasionModel.js";

export async function listOccasions(req, res) {
  const occasions = await getAllOccasions();
  res.json({ occasions });
}

export async function showOccasion(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid occasion ID", 400);
  }
  const occasion = await getOccasionById(id);
  if (!occasion) {
    throw new AppError("Occasion not found", 404);
  }
  res.json({ occasion });
}

export async function addOccasion(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length < 2) {
    throw new AppError("Occasion name must be at least 2 characters", 400);
  }
  const occasion = await createOccasion(name);
  res.status(201).json({ message: "Occasion added successfully", occasion });
}

export async function editOccasion(req, res) {
  const id = Number(req.params.id);
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid occasion ID", 400);
  }
  if (name.length < 2) {
    throw new AppError("Occasion name must be at least 2 characters", 400);
  }
  const occasion = await updateOccasion(id, name);
  if (!occasion) {
    throw new AppError("Occasion not found", 404);
  }
  res.json({ message: "Occasion updated successfully", occasion });
}

export async function removeOccasion(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid occasion ID", 400);
  }
  const deleted = await deleteOccasion(id);
  if (!deleted) {
    throw new AppError("Occasion not found", 404);
  }
  res.json({ message: "Occasion deleted successfully", occasion: deleted });
}
