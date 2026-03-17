// ============================================================
// Upload Controller
// Handles PDF parsing via pdf-parse
// ============================================================
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");
import fs from "fs";

/**
 * POST /api/upload-syllabus
 * Accepts a PDF file, parses it, and returns raw text.
 */
export async function uploadSyllabus(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please attach a PDF." });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(fileBuffer);

    // Clean up temp file
    fs.unlinkSync(req.file.path);

    const text = pdfData.text?.trim();
    if (!text || text.length < 20) {
      return res.status(422).json({ error: "PDF appears empty or unreadable." });
    }

    res.json({
      success: true,
      text,
      pages: pdfData.numpages,
      chars: text.length,
    });
  } catch (err) {
    console.error("Upload error:", err.message);
    // Clean up on error
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: "Failed to parse PDF.", detail: err.message });
  }
}
