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
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listGifts);
router.get("/recommend", recommendGifts);
router.post("/recommend", recommendGifts);
router.get("/compare", compareGifts);
router.get("/:id", showGift);
router.post("/", protect, authorizeRoles("admin"), addGift);
router.put("/:id", protect, authorizeRoles("admin"), editGift);
router.delete("/:id", protect, authorizeRoles("admin"), removeGift);

export default router;
