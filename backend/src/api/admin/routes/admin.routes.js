import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { requireAdmin } from "../../../middleware/requireAdmin.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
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
  { method: "PATCH", path: /^\/users\/\d+\/role$/, validators: updateAdminUserRoleValidation },
  { method: "PATCH", path: /^\/users\/\d+\/status$/, validators: updateAdminUserStatusValidation },
  { method: "GET", path: /^\/questions$/, validators: listAdminQuestionsValidation },
  { method: "DELETE", path: /^\/questions\/[a-f0-9]{16}$/, validators: deleteAdminQuestionValidation },
]));

router.get("/users", listAdminUsersController);
router.patch("/users/:userId/role", updateAdminUserRoleController);
router.patch("/users/:userId/status", updateAdminUserStatusController);
router.get("/questions", listAdminQuestionsController);
router.delete("/questions/:questionHash", deleteAdminQuestionController);

export default router;
