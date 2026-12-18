import { safeExecute } from "../../../../db/config.js";
import { BadRequestError, ForbiddenError, NotFoundError } from "../../../utils/errors/index.js";
import { deleteQuestionService } from "../../question/service/question.edit.service.js";

const escapeLike = (value) => value.replace(/[\\%_]/g, (character) => "\\" + character);

const getPagination = ({ page = 1, limit = 20 }) => {
  const currentPage = Number(page);
  const pageSize = Number(limit);
  if (!Number.isSafeInteger(currentPage) || currentPage < 1) throw new BadRequestError("page must be a positive integer");
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 50) throw new BadRequestError("limit must be between 1 and 50");
  const offset = (currentPage - 1) * pageSize;
  if (!Number.isSafeInteger(offset)) throw new BadRequestError("page offset is out of range");
  return { currentPage, pageSize, offset };
};

export const listAdminUsersService = async ({ page, limit, search = "" }) => {
  const { currentPage, pageSize, offset } = getPagination({ page, limit });
  const term = String(search || "").trim();
  const where = term ? "WHERE first_name LIKE ? OR last_name LIKE ? OR email LIKE ?" : "";
  const pattern = "%" + escapeLike(term) + "%";
  const params = term ? [pattern, pattern, pattern] : [];
  const countRows = await safeExecute("SELECT COUNT(*) AS total FROM users " + where, params);
  const total = Number(countRows[0]?.total || 0);
  const listWhere = term ? "WHERE u.first_name LIKE ? OR u.last_name LIKE ? OR u.email LIKE ?" : "";
  const rows = await safeExecute(
    "SELECT u.user_id AS id, u.first_name AS firstName, u.last_name AS lastName, " +
    "u.email, u.role, u.is_active AS isActive, u.created_at AS createdAt, " +
    "(SELECT COUNT(*) FROM questions q WHERE q.user_id = u.user_id) AS questionCount, " +
    "(SELECT COUNT(*) FROM answers a WHERE a.user_id = u.user_id) AS answerCount " +
    "FROM users u " + listWhere + " ORDER BY u.created_at DESC, u.user_id DESC LIMIT ? OFFSET ?",
    [...params, pageSize, offset],
  );
  return {
    users: rows.map((row) => ({
      ...row, id: Number(row.id), isActive: Number(row.isActive) === 1,
      questionCount: Number(row.questionCount), answerCount: Number(row.answerCount),
    })),
    page: currentPage, limit: pageSize, total,
    hasNextPage: offset + rows.length < total, hasPreviousPage: currentPage > 1,
  };
};

export const updateAdminUserRoleService = async ({ userId, role, adminId }) => {
  if (!Number.isSafeInteger(Number(userId)) || Number(userId) < 1) throw new BadRequestError("userId must be a positive integer");
  if (!["user", "admin"].includes(role)) throw new BadRequestError("role must be user or admin");
  if (Number(userId) === Number(adminId)) throw new ForbiddenError("You cannot change your own admin role.");
  const rows = await safeExecute("SELECT user_id, role FROM users WHERE user_id = ? LIMIT 1", [userId]);
  if (!rows.length) throw new NotFoundError("User not found.");
  if (rows[0].role === "admin" && role === "user") {
    const admins = await safeExecute("SELECT COUNT(*) AS total FROM users WHERE role = 'admin' AND is_active = 1", []);
    if (Number(admins[0]?.total || 0) <= 1) throw new ForbiddenError("You cannot demote the last active administrator.");
  }
  await safeExecute("UPDATE users SET role = ? WHERE user_id = ?", [role, userId]);
  return { userId: Number(userId), role };
};

export const updateAdminUserStatusService = async ({ userId, isActive, adminId }) => {
  const numericUserId = Number(userId);
  if (!Number.isSafeInteger(numericUserId) || numericUserId < 1) throw new BadRequestError("userId must be a positive integer");
  if (typeof isActive !== "boolean") throw new BadRequestError("isActive must be a boolean");
  if (numericUserId === Number(adminId) && !isActive) throw new ForbiddenError("You cannot deactivate your own account.");

  const rows = await safeExecute("SELECT user_id, role, is_active FROM users WHERE user_id = ? LIMIT 1", [numericUserId]);
  if (!rows.length) throw new NotFoundError("User not found.");

  if (rows[0].role === "admin" && Number(rows[0].is_active) === 1 && !isActive) {
    const admins = await safeExecute("SELECT COUNT(*) AS total FROM users WHERE role = 'admin' AND is_active = 1", []);
    if (Number(admins[0]?.total || 0) <= 1) throw new ForbiddenError("You cannot deactivate the last active administrator.");
  }

  await safeExecute("UPDATE users SET is_active = ? WHERE user_id = ?", [isActive ? 1 : 0, numericUserId]);
  return { userId: numericUserId, isActive };
};

export const listAdminQuestionsService = async ({ page, limit, search = "" }) => {
  const { currentPage, pageSize, offset } = getPagination({ page, limit });
  const term = String(search || "").trim();
  const where = term ? "WHERE q.title LIKE ? OR q.content LIKE ? OR u.email LIKE ?" : "";
  const pattern = "%" + escapeLike(term) + "%";
  const params = term ? [pattern, pattern, pattern] : [];
  const countRows = await safeExecute(
    "SELECT COUNT(*) AS total FROM questions q JOIN users u ON u.user_id = q.user_id " + where,
    params,
  );
  const total = Number(countRows[0]?.total || 0);
  const rows = await safeExecute(
    "SELECT q.question_id AS id, q.question_hash AS questionHash, q.title, q.content, " +
    "q.created_at AS createdAt, CONCAT(u.first_name, ' ', u.last_name) AS authorName, " +
    "u.email AS authorEmail, (SELECT COUNT(*) FROM answers a WHERE a.question_id = q.question_id) AS answerCount " +
    "FROM questions q JOIN users u ON u.user_id = q.user_id " + where +
    " ORDER BY q.created_at DESC, q.question_id DESC LIMIT ? OFFSET ?",
    [...params, pageSize, offset],
  );
  return {
    questions: rows.map((row) => ({ ...row, id: Number(row.id), answerCount: Number(row.answerCount) })),
    page: currentPage, limit: pageSize, total,
    hasNextPage: offset + rows.length < total, hasPreviousPage: currentPage > 1,
  };
};

export const deleteAdminQuestionService = async ({ questionHash, adminId }) =>
  deleteQuestionService({ questionHash, userId: adminId, userRole: "admin" });
