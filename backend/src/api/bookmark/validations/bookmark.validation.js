import { body } from "express-validator";

export const toggleBookmarkValidation = [
  body("questionId")
    .notEmpty()
    .withMessage("questionId is required")
    .bail()
    .isInt({ min: 1 })
    .withMessage("questionId must be a positive integer")
    .toInt(),
];
