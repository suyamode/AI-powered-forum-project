import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { notificationIdValidation } from "../validations/notification.validation.js";
import {
  getNotificationsController,
  getUnreadCountController,
  markNotificationAsReadController,
  markAllNotificationsAsReadController,
} from "../controller/notification.controller.js";

const router = express.Router();

// Validate parameterized notification routes through one router-level middleware.
router.use(createRouterValidation([
  { method: "PATCH", path: /^\/\d+\/read$/, validators: notificationIdValidation },
]));

router.get("/", authenticateUser, getNotificationsController);
router.get("/unread-count", authenticateUser, getUnreadCountController);
router.patch("/read-all", authenticateUser, markAllNotificationsAsReadController);
router.patch("/:id/read", authenticateUser, markNotificationAsReadController);

export default router;
