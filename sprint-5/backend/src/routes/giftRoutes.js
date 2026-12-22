import { Router } from "express";
import {
  listGifts,
  showGift,
  recommendGifts,
  compareGifts,
  addGift,
  editGift,
  uploadGiftPhoto,
  removeGift,
} from "../controllers/giftController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { uploadGiftImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", listGifts);
router.get("/recommend", recommendGifts);
router.post("/recommend", recommendGifts);
router.get("/compare", compareGifts);
router.get("/:id", showGift);
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  uploadGiftImage,
  checkFileSignature,
  addGift,
);
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  uploadGiftImage,
  checkFileSignature,
  editGift,
);
router.put(
  "/:id/image",
  protect,
  authorizeRoles("admin"),
  uploadGiftImage,
  checkFileSignature,
  uploadGiftPhoto,
);
router.delete("/:id", protect, authorizeRoles("admin"), removeGift);

export default router;
