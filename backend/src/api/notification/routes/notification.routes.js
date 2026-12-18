import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import { notificationIdValidation } from "../validations/notification.validation.js";
import {
  getNotificationsController,
  getUnreadCountController,
  markNotificationAsReadController,
  markAllNotificationsAsReadController,
} from "../controller/notification.controller.js";

const router = express.Router();

router.get("/", authenticateUser, getNotificationsController);
router.get("/unread-count", authenticateUser, getUnreadCountController);
router.patch("/read-all", authenticateUser, markAllNotificationsAsReadController);
router.patch(
  "/:id/read",
  authenticateUser,
  ...notificationIdValidation,
  validationErrorHandler,
  markNotificationAsReadController,
);

export default router;
