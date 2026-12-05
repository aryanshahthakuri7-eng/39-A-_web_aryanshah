import { AppError } from "../utils/AppError.js";
import {
  getCollectionsByUser,
  getCollectionById,
  createCollection,
  updateCollection,
  deleteCollection,
  addGiftToCollection,
  removeGiftFromCollection,
} from "../models/collectionModel.js";
import { getGiftById } from "../models/giftModel.js";

export async function listMyCollections(req, res) {
  const collections = await getCollectionsByUser(req.user.id);
  res.json({ collections });
}

export async function showCollection(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid collection ID", 400);
  }
  const collection = await getCollectionById(id, req.user.id);
  if (!collection) {
    throw new AppError("Collection not found", 404);
  }
  res.json({ collection });
}

export async function createMyCollection(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const description =
    typeof req.body?.description === "string" ? req.body.description.trim() : "";

  if (name.length < 2) {
    throw new AppError("Collection name must be at least 2 characters", 400);
  }

  const collection = await createCollection(req.user.id, name, description);
  res.status(201).json({
    message: "Collection created successfully",
    collection,
  });
}

export async function updateMyCollection(req, res) {
  const id = Number(req.params.id);
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const description =
    typeof req.body?.description === "string" ? req.body.description.trim() : "";

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid collection ID", 400);
  }
  if (name.length < 2) {
    throw new AppError("Collection name must be at least 2 characters", 400);
  }

  const collection = await updateCollection(id, req.user.id, name, description);
  if (!collection) {
    throw new AppError("Collection not found", 404);
  }

  res.json({
    message: "Collection updated successfully",
    collection,
  });
}

export async function deleteMyCollection(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid collection ID", 400);
  }
  const deleted = await deleteCollection(id, req.user.id);
  if (!deleted) {
    throw new AppError("Collection not found", 404);
  }
  res.json({ message: "Collection deleted successfully", collection: deleted });
}

export async function addGiftItem(req, res) {
  const collectionId = Number(req.params.id);
  const giftId = Number(req.body?.giftId);

  if (!Number.isInteger(collectionId) || collectionId <= 0 || !Number.isInteger(giftId) || giftId <= 0) {
    throw new AppError("Valid collection ID and giftId are required", 400);
  }

  const collection = await getCollectionById(collectionId, req.user.id);
  if (!collection) {
    throw new AppError("Collection not found", 404);
  }

  const gift = await getGiftById(giftId);
  if (!gift) {
    throw new AppError("Gift not found", 404);
  }

  await addGiftToCollection(collectionId, giftId);
  const updated = await getCollectionById(collectionId, req.user.id);
  res.status(201).json({
    message: "Gift added to collection",
    collection: updated,
  });
}

export async function removeGiftItem(req, res) {
  const collectionId = Number(req.params.id);
  const giftId = Number(req.params.giftId);

  if (!Number.isInteger(collectionId) || collectionId <= 0 || !Number.isInteger(giftId) || giftId <= 0) {
    throw new AppError("Valid collection ID and gift ID are required", 400);
  }

  const collection = await getCollectionById(collectionId, req.user.id);
  if (!collection) {
    throw new AppError("Collection not found", 404);
  }

  const removed = await removeGiftFromCollection(collectionId, giftId);
  if (!removed) {
    throw new AppError("Gift was not in this collection", 404);
  }

  res.json({ message: "Gift removed from collection" });
}
