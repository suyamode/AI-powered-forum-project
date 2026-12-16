import { StatusCodes } from "http-status-codes";
import {
  listAdminUsersService, updateAdminUserRoleService,
  listAdminQuestionsService, deleteAdminQuestionService,
} from "../service/admin.service.js";

export const listAdminUsersController = async (req, res, next) => {
  try {
    const data = await listAdminUsersService(req.query);
    res.status(StatusCodes.OK).json({ success: true, data });
  } catch (error) { next(error); }
};

export const updateAdminUserRoleController = async (req, res, next) => {
  try {
    const data = await updateAdminUserRoleService({
      userId: Number(req.params.userId), role: req.body.role, adminId: req.user.id,
    });
    res.status(StatusCodes.OK).json({ success: true, message: "User role updated.", data });
  } catch (error) { next(error); }
};

export const listAdminQuestionsController = async (req, res, next) => {
  try {
    const data = await listAdminQuestionsService(req.query);
    res.status(StatusCodes.OK).json({ success: true, data });
  } catch (error) { next(error); }
};

export const deleteAdminQuestionController = async (req, res, next) => {
  try {
    const data = await deleteAdminQuestionService({ questionHash: req.params.questionHash, adminId: req.user.id });
    res.status(StatusCodes.OK).json({ success: true, message: "Question deleted.", data });
  } catch (error) { next(error); }
};
