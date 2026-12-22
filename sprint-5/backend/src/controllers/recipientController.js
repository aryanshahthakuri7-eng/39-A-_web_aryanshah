import { AppError } from "../utils/AppError.js";
import {
  getRecipientsByUser,
  getRecipientById,
  createRecipient,
  updateRecipient,
  deleteRecipient,
} from "../models/recipientModel.js";

export async function listMyRecipients(req, res) {
  const recipients = await getRecipientsByUser(req.userId);
  res.json({ recipients });
}

export async function showRecipient(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid recipient ID", 400);
  }
  const recipient = await getRecipientById(id, req.userId);
  if (!recipient) {
    throw new AppError("Recipient not found", 404);
  }
  res.json({ recipient });
}

export async function addMyRecipient(req, res) {
  const { name, relationship, occasion, budget, interest, notes } = req.body ?? {};
  if (
    !name?.trim() ||
    !relationship?.trim() ||
    !occasion?.trim() ||
    !budget?.trim() ||
    !interest?.trim()
  ) {
    throw new AppError(
      "name, relationship, occasion, budget, and interest are required",
      400,
    );
  }

  const recipient = await createRecipient(req.userId, {
    name: name.trim(),
    relationship: relationship.trim(),
    occasion: occasion.trim(),
    budget: budget.trim(),
    interest: interest.trim(),
    notes: typeof notes === "string" ? notes.trim() : "",
  });

  res.status(201).json({
    message: "Recipient saved successfully",
    recipient,
  });
}

export async function editMyRecipient(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid recipient ID", 400);
  }

  const { name, relationship, occasion, budget, interest, notes } = req.body ?? {};
  if (
    !name?.trim() ||
    !relationship?.trim() ||
    !occasion?.trim() ||
    !budget?.trim() ||
    !interest?.trim()
  ) {
    throw new AppError(
      "name, relationship, occasion, budget, and interest are required",
      400,
    );
  }

  const updated = await updateRecipient(id, req.userId, {
    name: name.trim(),
    relationship: relationship.trim(),
    occasion: occasion.trim(),
    budget: budget.trim(),
    interest: interest.trim(),
    notes: typeof notes === "string" ? notes.trim() : "",
  });

  if (!updated) {
    throw new AppError("Recipient not found", 404);
  }

  res.json({
    message: "Recipient updated successfully",
    recipient: updated,
  });
}

export async function removeMyRecipient(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid recipient ID", 400);
  }
  const deleted = await deleteRecipient(id, req.userId);
  if (!deleted) {
    throw new AppError("Recipient not found", 404);
  }
  res.json({
    message: "Recipient deleted successfully",
    recipient: deleted,
  });
}
