import { Router } from "express";
import {
  listOccasions,
  showOccasion,
  addOccasion,
  editOccasion,
  removeOccasion,
} from "../controllers/occasionController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listOccasions);
router.get("/:id", showOccasion);
router.post("/", protect, authorizeRoles("admin"), addOccasion);
router.put("/:id", protect, authorizeRoles("admin"), editOccasion);
router.delete("/:id", protect, authorizeRoles("admin"), removeOccasion);

export default router;
