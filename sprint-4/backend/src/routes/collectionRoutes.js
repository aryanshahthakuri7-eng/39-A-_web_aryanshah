import { Router } from "express";
import {
  listMyCollections,
  showCollection,
  createMyCollection,
  updateMyCollection,
  deleteMyCollection,
  addGiftItem,
  removeGiftItem,
} from "../controllers/collectionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", listMyCollections);
router.post("/", createMyCollection);
router.get("/:id", showCollection);
router.put("/:id", updateMyCollection);
router.delete("/:id", deleteMyCollection);
router.post("/:id/gifts", addGiftItem);
router.delete("/:id/gifts/:giftId", removeGiftItem);

export default router;
