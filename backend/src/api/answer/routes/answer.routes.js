import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { createAnswerController, voteOnAnswerController } from "../controller/answer.controller.js";
import { deleteAnswerController, updateAnswerController } from "../controller/answer.edit.controller.js";
import { createAnswerValidation, deleteAnswerValidation, voteValidation } from "../validations/answer.validation.js";
import { updateAnswerValidation } from "../validations/answer.edit.validation.js";

const router = express.Router();

router.use(createRouterValidation([
  { method: "POST", path: /^\/$/, validators: createAnswerValidation },
  { method: "PUT", path: /^\/\d+$/, validators: updateAnswerValidation },
  { method: "DELETE", path: /^\/\d+$/, validators: deleteAnswerValidation },
  { method: "POST", path: /^\/\d+\/vote$/, validators: voteValidation },
]));

router.post("/", authenticateUser, createAnswerController);
router.put("/:id", authenticateUser, updateAnswerController);
router.delete("/:id", authenticateUser, deleteAnswerController);
router.post("/:answerId/vote", authenticateUser, voteOnAnswerController);

export default router;
