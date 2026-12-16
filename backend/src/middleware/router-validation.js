import { validationResult } from "express-validator";
import { BadRequestError } from "../utils/errors/index.js";

/**
 * Runs the matching route's express-validator chains from one router-level
 * middleware, then checks the collected result once.
 */
export const createRouterValidation = (rules = []) => async (req, res, next) => {
  const rule = rules.find((item) => item.method === req.method && item.path.test(req.path));
  if (!rule) return next();

  try {
    for (const validator of rule.validators) await validator.run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new BadRequestError(errors.array().map((error) => error.msg).join(". "));
    }
    return next();
  } catch (error) {
    return next(error);
  }
};
