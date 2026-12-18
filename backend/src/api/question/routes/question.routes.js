import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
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
  { method: "GET", path: /^\/[a-f0-9]{16}\/similar$/, validators: getSimilarQuestionsValidation },
  { method: "GET", path: /^\/[a-f0-9]{16}$/, validators: singleQuestionValidation },
  { method: "POST", path: /^\/[a-f0-9]{16}\/vote$/, validators: voteQuestionValidation },
  { method: "POST", path: /^\/[a-f0-9]{16}\/answer-fit$/, validators: assessAnswerAgainstQuestionValidation },
  { method: "PUT", path: /^\/[a-f0-9]{16}$/, validators: updateQuestionValidation },
  { method: "DELETE", path: /^\/[a-f0-9]{16}$/, validators: singleQuestionValidation },
]));

router.post("/", authenticateUser, createQuestionController);
router.get("/", authenticateUser, getQuestionsController);
router.get("/search", authenticateUser, searchQuestionsSemanticController);
router.post("/draft-coach", authenticateUser, generateQuestionDraftCoachController);
router.get("/:questionHash/similar", authenticateUser, getSimilarQuestionsController);
router.get("/:questionHash", authenticateUser, getSingleQuestionController);
router.post("/:questionHash/vote", authenticateUser, voteOnQuestionController);
router.post("/:questionHash/answer-fit", authenticateUser, assessAnswerAgainstQuestionController);
router.put("/:questionHash", authenticateUser, updateQuestionController);
router.delete("/:questionHash", authenticateUser, deleteQuestionController);

export default router;
