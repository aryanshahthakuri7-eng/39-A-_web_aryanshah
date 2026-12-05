import { Router } from "express";
import {
  listOccasions,
  showOccasion,
  addOccasion,
  editOccasion,
  removeOccasion,
} from "../controllers/occasionController.js";
import { requireAuth, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listOccasions);
router.get("/:id", showOccasion);
router.post("/", requireAuth, requireAdmin, addOccasion);
router.put("/:id", requireAuth, requireAdmin, editOccasion);
router.delete("/:id", requireAuth, requireAdmin, removeOccasion);

export default router;
