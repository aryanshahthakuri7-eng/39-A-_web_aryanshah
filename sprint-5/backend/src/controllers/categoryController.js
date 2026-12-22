import { AppError } from "../utils/AppError.js";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../models/categoryModel.js";

export async function listCategories(req, res) {
  const categories = await getAllCategories();
  res.json({ categories });
}

export async function showCategory(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid category ID", 400);
  }
  const category = await getCategoryById(id);
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({ category });
}

export async function addCategory(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length < 2) {
    throw new AppError("Category name must be at least 2 characters", 400);
  }
  const category = await createCategory(name);
  res.status(201).json({ message: "Category added successfully", category });
}

export async function editCategory(req, res) {
  const id = Number(req.params.id);
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid category ID", 400);
  }
  if (name.length < 2) {
    throw new AppError("Category name must be at least 2 characters", 400);
  }
  const category = await updateCategory(id, name);
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category updated successfully", category });
}

export async function removeCategory(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid category ID", 400);
  }
  const deleted = await deleteCategory(id);
  if (!deleted) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category deleted successfully", category: deleted });
}
