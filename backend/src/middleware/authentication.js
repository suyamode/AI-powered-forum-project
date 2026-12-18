import jwt from "jsonwebtoken";
import { safeExecute } from "../../db/config.js";
import { UnauthenticatedError } from "../utils/errors/index.js";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}

export const authenticateUser = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthenticatedError("Authentication invalid"));
  }

  try {
    const token = authHeader.slice("Bearer ".length);
    const payload = jwt.verify(token, JWT_SECRET);
    const rows = await safeExecute(
      "SELECT user_id, first_name, last_name, role, is_active FROM users WHERE user_id = ? LIMIT 1",
      [payload.id],
    );

    if (!rows.length || Number(rows[0].is_active) !== 1) {
      return next(new UnauthenticatedError("This account is unavailable. Please contact an administrator."));
    }

    req.user = {
      id: rows[0].user_id,
      firstName: rows[0].first_name,
      lastName: rows[0].last_name,
      role: rows[0].role,
    };
    return next();
  } catch (error) {
    if (error instanceof UnauthenticatedError) return next(error);
    if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
      return next(new UnauthenticatedError("Authentication invalid"));
    }
    return next(error);
  }
};
