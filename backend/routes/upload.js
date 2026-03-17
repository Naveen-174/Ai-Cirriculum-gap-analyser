// ============================================================
// Upload Route
// POST /api/upload-syllabus — handles PDF file upload
// ============================================================
import express from "express";
import multer from "multer";
import path from "path";
import os from "os";
import { uploadSyllabus } from "../controllers/uploadController.js";

const router = express.Router();

// Store files in OS temp dir
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, os.tmpdir()),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `syllabus-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

router.post("/upload-syllabus", upload.single("syllabus"), uploadSyllabus);

export default router;
