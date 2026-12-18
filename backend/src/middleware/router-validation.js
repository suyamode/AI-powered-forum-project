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
    // Router-level middleware runs before Express matches the route, so
    // req.params is still empty here. Populate the documentId from the
    // already-matched URL before running param("documentId") validators.
    if (req.params?.documentId === undefined) {
      const documentIdMatch = req.path.match(/\/documents\/([^/]+)/);
      if (documentIdMatch) {
        req.params = { ...req.params, documentId: documentIdMatch[1] };
      }
    }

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
