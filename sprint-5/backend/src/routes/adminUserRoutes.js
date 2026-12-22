import { Router } from "express";
import {
  listUsers,
  changeUserRole,
  removeUser,
} from "../controllers/adminUserController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, authorizeRoles("admin"));

router.get("/", listUsers);
router.put("/:id/role", changeUserRole);
router.delete("/:id", removeUser);

export default router;
