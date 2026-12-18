import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import {
  changeMyPassword, getMyProfile, getUserAvatar, removeMyAvatar,
  updateMyProfile, uploadMyAvatar,
} from "../controller/user.controller.js";
import { uploadSingleAvatar } from "../validations/user.upload.config.js";
import {
  changePasswordValidation, updateProfileValidation, userIdParamValidation,
} from "../validations/user.validation.js";

const router = express.Router();

router.use(createRouterValidation([
  { method: "PATCH", path: /^\/me$/, validators: updateProfileValidation },
  { method: "PATCH", path: /^\/me\/password$/, validators: changePasswordValidation },
]));

router.get("/me", authenticateUser, getMyProfile);
router.patch("/me", authenticateUser, updateMyProfile);
router.patch("/me/password", authenticateUser, changeMyPassword);
// Authentication must precede Multer because storage uses req.user.id.
router.post("/me/avatar", authenticateUser, uploadSingleAvatar, uploadMyAvatar);
router.delete("/me/avatar", authenticateUser, removeMyAvatar);
router.get(
  "/:userId/avatar",
  ...userIdParamValidation,
  validationErrorHandler,
  getUserAvatar,
);

export default router;
