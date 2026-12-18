import { body, param } from "express-validator";

export const createAnswerValidation = [
  body("questionId").isInt({ min: 1 }).withMessage("questionId must be a positive integer").toInt(),
  body("content").isString().withMessage("content must be a string").bail()
    .trim().isLength({ min: 20, max: 10000 })
    .withMessage("content must be between 20 and 10000 characters"),
];

export const voteValidation = [
  param("answerId").isInt({ min: 1 }).withMessage("answerId must be a positive integer").toInt(),
  body("value").isIn([1, -1]).withMessage("value must be 1 or -1").toInt(),
];

export const deleteAnswerValidation = [
  param("id").isInt({ min: 1 }).withMessage("id must be a positive integer").toInt(),
];
