import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { createRouterValidation } from "../../../middleware/router-validation.js";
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

router.use(createRouterValidation([
  { method: "GET", path: /^\/documents\/\d+$/, validators: documentIdParamValidation },
  { method: "GET", path: /^\/documents\/\d+\/search$/, validators: searchDocumentValidation },
  { method: "GET", path: /^\/documents\/\d+\/file$/, validators: documentIdParamValidation },
  { method: "DELETE", path: /^\/documents\/\d+$/, validators: documentIdParamValidation },
  { method: "POST", path: /^\/documents\/\d+\/query$/, validators: [...documentIdParamValidation, ...queryDocumentBodyValidation] },
]));

router.get("/documents", authenticateUser, listDocumentsController);
// Keep authentication before Multer because storage uses req.user.id.
router.post("/documents", authenticateUser, uploadSinglePdf, createDocumentController);
router.get("/documents/:documentId", authenticateUser, getDocumentMetaController);
router.get("/documents/:documentId/search", authenticateUser, searchInDocumentController);
router.get("/documents/:documentId/file", authenticateUser, getDocumentFileController);
router.delete("/documents/:documentId", authenticateUser, deleteDocumentController);
router.post("/documents/:documentId/query", authenticateUser, queryDocumentController);

export default router;
