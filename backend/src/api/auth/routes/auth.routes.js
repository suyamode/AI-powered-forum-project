import express from "express";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import {
  registerController, loginController, googleLoginController,
  requestPasswordResetController, resetPasswordController,
} from "../controller/auth.controller.js";
import {
  registerValidation, loginValidation, googleLoginValidation,
  requestPasswordResetValidation, resetPasswordValidation,
} from "../validations/auth.validation.js";

const router = express.Router();

router.use(createRouterValidation([
  { method: "POST", path: /^\/register$/, validators: registerValidation },
  { method: "POST", path: /^\/login$/, validators: loginValidation },
  { method: "POST", path: /^\/google$/, validators: googleLoginValidation },
  { method: "POST", path: /^\/forgot-password$/, validators: requestPasswordResetValidation },
  { method: "POST", path: /^\/reset-password$/, validators: resetPasswordValidation },
]));

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/google", googleLoginController);
router.post("/forgot-password", requestPasswordResetController);
router.post("/reset-password", resetPasswordController);

export default router;
