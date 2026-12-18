import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { requireAdmin } from "../../../middleware/requireAdmin.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
import { listFlagsController, resolveFlagController } from "../controller/moderation.controller.js";
import { listFlagsValidation, resolveFlagValidation } from "../validations/moderation.validation.js";

const router = express.Router();
router.use(authenticateUser, requireAdmin);
router.use(createRouterValidation([
  { method: "GET", path: /^\/flags$/, validators: listFlagsValidation },
  { method: "PUT", path: /^\/flags\/\d+$/, validators: resolveFlagValidation },
]));

router.get("/flags", listFlagsController);
router.put("/flags/:flagId", resolveFlagController);

export default router;
