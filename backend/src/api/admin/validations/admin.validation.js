import { body, param, query } from "express-validator";

const paginationRules = [
  query("page").optional().isInt({ min: 1 }).withMessage("page must be a positive integer").bail()
    .custom((value) => Number.isSafeInteger(Number(value))).withMessage("page must be a safe integer").toInt(),
  query("limit").optional().isInt({ min: 1, max: 50 }).withMessage("limit must be between 1 and 50").toInt(),
  query("search").optional().isString().withMessage("search must be a string").bail()
    .trim().isLength({ max: 100 }).withMessage("search must be at most 100 characters"),
];

export const listAdminUsersValidation = [...paginationRules];
export const listAdminQuestionsValidation = [...paginationRules];

export const updateAdminUserRoleValidation = [
  param("userId").isInt({ min: 1 }).withMessage("userId must be a positive integer").bail()
    .custom((value) => Number.isSafeInteger(Number(value))).withMessage("userId must be a safe integer").toInt(),
  body("role").isIn(["user", "admin"]).withMessage("role must be user or admin"),
];

export const updateAdminUserStatusValidation = [
  param("userId").isInt({ min: 1 }).withMessage("userId must be a positive integer").bail()
    .custom((value) => Number.isSafeInteger(Number(value))).withMessage("userId must be a safe integer").toInt(),
  body("isActive").isBoolean().withMessage("isActive must be a boolean").toBoolean(),
];

export const deleteAdminQuestionValidation = [
  param("questionHash").matches(/^[a-f0-9]{16}$/).withMessage("Question hash must be exactly 16 lowercase hexadecimal characters"),
];
