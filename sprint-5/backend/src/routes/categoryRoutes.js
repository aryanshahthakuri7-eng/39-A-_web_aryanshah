import { Router } from "express";
import {
  listCategories,
  showCategory,
  addCategory,
  editCategory,
  removeCategory,
} from "../controllers/categoryController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listCategories);
router.get("/:id", showCategory);
router.post("/", protect, authorizeRoles("admin"), addCategory);
router.put("/:id", protect, authorizeRoles("admin"), editCategory);
router.delete("/:id", protect, authorizeRoles("admin"), removeCategory);

export default router;
