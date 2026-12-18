import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { validationErrorHandler } from "../../../middleware/validation-handler.js";
import { uploadSinglePdf } from "../validations/rag.upload.config.js";
import {
  createDocumentController, getDocumentFileController, deleteDocumentController,
  queryDocumentController, getDocumentMetaController, listDocumentsController,
  searchInDocumentController,
} from "../controller/rag.controller.js";
import {
  documentIdParamValidation, searchDocumentValidation, queryDocumentBodyValidation,
} from "../validations/rag.validation.js";

const router = express.Router();

router.get("/documents", authenticateUser, listDocumentsController);
// Keep authentication before Multer because storage uses req.user.id.
router.post("/documents", authenticateUser, uploadSinglePdf, createDocumentController);
router.get(
  "/documents/:documentId",
  authenticateUser,
  ...documentIdParamValidation,
  validationErrorHandler,
  getDocumentMetaController,
);
router.get(
  "/documents/:documentId/search",
  authenticateUser,
  ...searchDocumentValidation,
  validationErrorHandler,
  searchInDocumentController,
);
router.get(
  "/documents/:documentId/file",
  authenticateUser,
  ...documentIdParamValidation,
  validationErrorHandler,
  getDocumentFileController,
);
router.delete(
  "/documents/:documentId",
  authenticateUser,
  ...documentIdParamValidation,
  validationErrorHandler,
  deleteDocumentController,
);
router.post(
  "/documents/:documentId/query",
  authenticateUser,
  ...documentIdParamValidation,
  ...queryDocumentBodyValidation,
  validationErrorHandler,
  queryDocumentController,
);

export default router;
