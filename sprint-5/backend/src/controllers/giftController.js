import { AppError } from "../utils/AppError.js";
import {
  getAllGifts,
  getGiftById,
  getGiftsByIds,
  createGift,
  updateGift,
  setGiftImage,
  deleteGift,
} from "../models/giftModel.js";
import { getCategoryById } from "../models/categoryModel.js";
import { getOccasionById } from "../models/occasionModel.js";
import { evaluateGiftMatch, formatNepalesePrice } from "../utils/recommender.js";
import { removeUpload } from "../utils/files.js";

function withFormattedPrice(gift) {
  return { ...gift, formatted_price: formatNepalesePrice(gift.price) };
}

export async function listGifts(req, res) {
  const gifts = await getAllGifts(req.query);
  res.json({ count: gifts.length, gifts: gifts.map(withFormattedPrice) });
}

export async function showGift(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid gift ID", 400);
  }
  const gift = await getGiftById(id);
  if (!gift) {
    throw new AppError("Gift not found", 404);
  }

  const { recipient, occasion, budget, interest } = req.query;
  const hasPrefs = Boolean(recipient || occasion || budget || interest);
  const response = { gift: withFormattedPrice(gift) };
  if (hasPrefs) {
    response.match = evaluateGiftMatch(gift, {
      recipient,
      occasion,
      budget,
      interest,
    });
  }
  res.json(response);
}

export async function recommendGifts(req, res) {
  const source = req.method === "POST" ? req.body : req.query;
  const prefs = {
    recipient: source?.recipient ?? "",
    occasion: source?.occasion ?? "",
    budget: source?.budget ?? "",
    interest: source?.interest ?? "",
  };

  if (!prefs.recipient && !prefs.occasion && !prefs.budget && !prefs.interest) {
    throw new AppError(
      "At least one preference (recipient, occasion, budget, or interest) is required",
      400,
    );
  }

  const allGifts = await getAllGifts();
  const scored = allGifts
    .map((gift) => ({
      ...withFormattedPrice(gift),
      match: evaluateGiftMatch(gift, prefs),
    }))
    .sort((a, b) => b.match.score - a.match.score);

  const perfectMatches = scored.filter((g) => g.match.score === 4).length;

  res.json({
    preferences: prefs,
    perfectMatches,
    message:
      perfectMatches === 0
        ? "No Perfect Matches Found. Showing best available alternatives."
        : `Found ${perfectMatches} highly recommended gift(s).`,
    recommendations: scored,
  });
}

export async function compareGifts(req, res) {
  const raw = String(req.query.ids ?? "");
  const ids = raw
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((n) => Number.isInteger(n) && n > 0);

  if (ids.length < 2 || ids.length > 3) {
    throw new AppError(
      "Provide 2 or 3 comma-separated gift IDs (e.g. ?ids=1,2,3)",
      400,
    );
  }

  const gifts = await getGiftsByIds(ids);
  res.json({ count: gifts.length, gifts: gifts.map(withFormattedPrice) });
}

export async function addGift(req, res) {
  const uploadedImage = req.file ? `gifts/${req.file.filename}` : null;

  try {
    const { name, description, price, image, categoryId, occasionId, recipient, interest } =
      req.body ?? {};

    if (
      !name?.trim() ||
      !description?.trim() ||
      !(Number(price) > 0) ||
      !Number.isInteger(Number(categoryId)) ||
      !Number.isInteger(Number(occasionId)) ||
      !recipient?.trim() ||
      !interest?.trim()
    ) {
      throw new AppError(
        "name, description, positive price, categoryId, occasionId, recipient, and interest are required",
        400,
      );
    }

    const category = await getCategoryById(Number(categoryId));
    if (!category) throw new AppError("Category not found", 404);

    const occasion = await getOccasionById(Number(occasionId));
    if (!occasion) throw new AppError("Occasion not found", 404);

    const gift = await createGift({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      image: uploadedImage || image?.trim() || "gifts/default_gift.jpg",
      categoryId: Number(categoryId),
      occasionId: Number(occasionId),
      recipient: recipient.trim(),
      interest: interest.trim(),
    });

    res.status(201).json({
      message: "Gift added successfully",
      gift: withFormattedPrice(gift),
    });
  } catch (err) {
    if (uploadedImage) {
      await removeUpload(uploadedImage);
    }
    throw err;
  }
}

export async function editGift(req, res) {
  const uploadedImage = req.file ? `gifts/${req.file.filename}` : null;

  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid gift ID", 400);
    }

    const existing = await getGiftById(id);
    if (!existing) {
      throw new AppError("Gift not found", 404);
    }

    const body = req.body ?? {};
    const categoryId = body.categoryId ? Number(body.categoryId) : existing.category_id;
    const occasionId = body.occasionId ? Number(body.occasionId) : existing.occasion_id;
    const price = body.price !== undefined ? Number(body.price) : existing.price;

    if (!(price > 0)) {
      throw new AppError("Price must be greater than 0", 400);
    }

    const updated = await updateGift(id, {
      name: body.name?.trim() || existing.name,
      description: body.description?.trim() || existing.description,
      price,
      image: uploadedImage || body.image?.trim() || existing.image,
      categoryId,
      occasionId,
      recipient: body.recipient?.trim() || existing.recipient,
      interest: body.interest?.trim() || existing.interest,
    });

    if (uploadedImage) {
      await removeUpload(existing.image);
    }

    res.json({
      message: "Gift updated successfully",
      gift: withFormattedPrice(updated),
    });
  } catch (err) {
    if (uploadedImage) {
      await removeUpload(uploadedImage);
    }
    throw err;
  }
}

export async function uploadGiftPhoto(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid gift ID", 400);
  }
  if (!req.file) {
    throw new AppError("Choose a gift image to upload", 400);
  }

  const newPath = `gifts/${req.file.filename}`;
  try {
    const existing = await getGiftById(id);
    if (!existing) {
      throw new AppError("Gift not found", 404);
    }
    const updated = await setGiftImage(id, newPath);
    await removeUpload(existing.image);
    res.json({
      message: "Gift image uploaded successfully",
      gift: withFormattedPrice(updated),
    });
  } catch (err) {
    await removeUpload(newPath);
    throw err;
  }
}

export async function removeGift(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid gift ID", 400);
  }
  const deleted = await deleteGift(id);
  if (!deleted) {
    throw new AppError("Gift not found", 404);
  }
  await removeUpload(deleted.image);
  res.json({ message: "Gift deleted successfully", gift: deleted });
}
