import { Router } from "express";
import {
  listMyRecipients,
  showRecipient,
  addMyRecipient,
  editMyRecipient,
  removeMyRecipient,
} from "../controllers/recipientController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", listMyRecipients);
router.post("/", addMyRecipient);
router.get("/:id", showRecipient);
router.put("/:id", editMyRecipient);
router.delete("/:id", removeMyRecipient);

export default router;
