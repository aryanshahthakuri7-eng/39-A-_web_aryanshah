import { Router } from "express";
import {
  listGifts,
  showGift,
  recommendGifts,
  compareGifts,
  addGift,
  editGift,
  removeGift,
} from "../controllers/giftController.js";
import { requireAuth, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listGifts);
router.get("/recommend", recommendGifts);
router.post("/recommend", recommendGifts);
router.get("/compare", compareGifts);
router.get("/:id", showGift);
router.post("/", requireAuth, requireAdmin, addGift);
router.put("/:id", requireAuth, requireAdmin, editGift);
router.delete("/:id", requireAuth, requireAdmin, removeGift);

export default router;
