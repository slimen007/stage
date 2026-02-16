import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { auth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";
import { listDocuments, uploadDocument, setDocumentStatus, deleteDocument } from "../controllers/documents.controller.js";

const router = Router();
router.use(auth);

// Ensure uploads folder exists
const UPLOAD_DIR = "uploads";
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safe = Date.now() + "-" + (file.originalname || "file").replace(/\s+/g, "_").replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, safe);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ["application/pdf", "image/jpeg", "image/png"];
  if (file.mimetype && allowed.includes(file.mimetype)) return cb(null, true);
  cb(new Error("Only PDF and image files are allowed"), false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } });

router.get("/", listDocuments);
router.post("/upload", requireRole("INTERN", "ADMIN"), upload.single("file"), uploadDocument);
router.put("/:id/status", requireRole("COMPANY", "ADMIN"), setDocumentStatus);
router.delete("/:id", requireRole("ADMIN"), deleteDocument);

export default router;
