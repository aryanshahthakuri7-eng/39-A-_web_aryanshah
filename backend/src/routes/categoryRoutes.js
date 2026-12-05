import { Router } from "express";
import {
  listCategories,
  showCategory,
  addCategory,
  editCategory,
  removeCategory,
} from "../controllers/categoryController.js";
import { requireAuth, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listCategories);
router.get("/:id", showCategory);
router.post("/", requireAuth, requireAdmin, addCategory);
router.put("/:id", requireAuth, requireAdmin, editCategory);
router.delete("/:id", requireAuth, requireAdmin, removeCategory);

export default router;
