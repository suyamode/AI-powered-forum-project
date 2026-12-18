import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { requireAdmin } from "../../../middleware/requireAdmin.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import {
  listAdminUsersController, updateAdminUserRoleController, updateAdminUserStatusController,
  listAdminQuestionsController, deleteAdminQuestionController,
} from "../controller/admin.controller.js";
import {
  listAdminUsersValidation, updateAdminUserRoleValidation, updateAdminUserStatusValidation,
  listAdminQuestionsValidation, deleteAdminQuestionValidation,
} from "../validations/admin.validation.js";

const router = express.Router();
router.use(authenticateUser, requireAdmin);
router.use(createRouterValidation([
  { method: "GET", path: /^\/users$/, validators: listAdminUsersValidation },
  { method: "GET", path: /^\/questions$/, validators: listAdminQuestionsValidation },
]));

router.get("/users", listAdminUsersController);
router.patch(
  "/users/:userId/role",
  ...updateAdminUserRoleValidation,
  validationErrorHandler,
  updateAdminUserRoleController,
);
router.patch(
  "/users/:userId/status",
  ...updateAdminUserStatusValidation,
  validationErrorHandler,
  updateAdminUserStatusController,
);
router.get("/questions", listAdminQuestionsController);
router.delete(
  "/questions/:questionHash",
  ...deleteAdminQuestionValidation,
  validationErrorHandler,
  deleteAdminQuestionController,
);

export default router;
