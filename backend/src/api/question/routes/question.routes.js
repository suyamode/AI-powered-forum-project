import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import {
  deleteQuestionController, updateQuestionController,
} from "../controller/question.edit.controller.js";
import {
  getQuestionsController, getSingleQuestionController,
  assessAnswerAgainstQuestionController, generateQuestionDraftCoachController,
  getSimilarQuestionsController, searchQuestionsSemanticController,
  createQuestionController, voteOnQuestionController,
} from "../controller/question.controller.js";
import {
  getQuestionsValidation, singleQuestionValidation,
  assessAnswerAgainstQuestionValidation, generateQuestionDraftCoachValidation,
  getSimilarQuestionsValidation, searchQuestionsValidation,
  createQuestionValidation, voteQuestionValidation,
} from "../validations/question.validation.js";
import { updateQuestionValidation } from "../validations/question.edit.validation.js";

const router = express.Router();

router.use(createRouterValidation([
  { method: "POST", path: /^\/$/, validators: createQuestionValidation },
  { method: "GET", path: /^\/$/, validators: getQuestionsValidation },
  { method: "GET", path: /^\/search$/, validators: searchQuestionsValidation },
  { method: "POST", path: /^\/draft-coach$/, validators: generateQuestionDraftCoachValidation },
]));

router.post("/", authenticateUser, createQuestionController);
router.get("/", authenticateUser, getQuestionsController);
router.get("/search", authenticateUser, searchQuestionsSemanticController);
router.post("/draft-coach", authenticateUser, generateQuestionDraftCoachController);
router.get(
  "/:questionHash/similar",
  authenticateUser,
  ...getSimilarQuestionsValidation,
  validationErrorHandler,
  getSimilarQuestionsController,
);
router.get(
  "/:questionHash",
  authenticateUser,
  ...singleQuestionValidation,
  validationErrorHandler,
  getSingleQuestionController,
);
router.post(
  "/:questionHash/vote",
  authenticateUser,
  ...voteQuestionValidation,
  validationErrorHandler,
  voteOnQuestionController,
);
router.post(
  "/:questionHash/answer-fit",
  authenticateUser,
  ...assessAnswerAgainstQuestionValidation,
  validationErrorHandler,
  assessAnswerAgainstQuestionController,
);
router.put(
  "/:questionHash",
  authenticateUser,
  ...updateQuestionValidation,
  validationErrorHandler,
  updateQuestionController,
);
router.delete(
  "/:questionHash",
  authenticateUser,
  ...singleQuestionValidation,
  validationErrorHandler,
  deleteQuestionController,
);

export default router;
