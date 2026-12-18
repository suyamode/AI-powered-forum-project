import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import { createAnswerController, voteOnAnswerController } from "../controller/answer.controller.js";
import { deleteAnswerController, updateAnswerController } from "../controller/answer.edit.controller.js";
import { createAnswerValidation, deleteAnswerValidation, voteValidation } from "../validations/answer.validation.js";
import { updateAnswerValidation } from "../validations/answer.edit.validation.js";

const router = express.Router();

router.use(createRouterValidation([
  { method: "POST", path: /^\/$/, validators: createAnswerValidation },
]));

router.post("/", authenticateUser, createAnswerController);
router.put(
  "/:id",
  authenticateUser,
  ...updateAnswerValidation,
  validationErrorHandler,
  updateAnswerController,
);
router.delete(
  "/:id",
  authenticateUser,
  ...deleteAnswerValidation,
  validationErrorHandler,
  deleteAnswerController,
);
router.post(
  "/:answerId/vote",
  authenticateUser,
  ...voteValidation,
  validationErrorHandler,
  voteOnAnswerController,
);

export default router;
