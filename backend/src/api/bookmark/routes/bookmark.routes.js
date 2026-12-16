import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { toggleBookmarkValidation } from "../validations/bookmark.validation.js";
import {
  toggleBookmarkController,
  getUserBookmarksController,
} from "../controller/bookmark.controller.js";

const router = express.Router();

// Run matching express-validator chains through one router-level middleware.
router.use(createRouterValidation([
  { method: "POST", path: /^\/$/, validators: toggleBookmarkValidation },
]));

router.post("/", authenticateUser, toggleBookmarkController);
router.get("/", authenticateUser, getUserBookmarksController);

export default router;
