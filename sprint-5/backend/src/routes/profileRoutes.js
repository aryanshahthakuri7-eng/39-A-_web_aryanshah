import { Router } from "express";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  getProfile,
  updateProfile,
  updateAvatar,
  deleteAvatar,
} from "../controllers/profileController.js";

const router = Router();

router.get("/", getProfile);
router.put("/", updateProfile);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
