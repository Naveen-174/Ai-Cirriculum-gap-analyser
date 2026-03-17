// ============================================================
// AI Curriculum Gap Analyzer — Backend Server
// Express + ES Modules + Gemini AI
// ============================================================
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import uploadRoute from "./routes/upload.js";
import analyzeRoute from "./routes/analyze.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// ── Routes ──────────────────────────────────────────────────
app.use("/api", uploadRoute);
app.use("/api", analyzeRoute);

// ── Health Check ────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "AI Curriculum Gap Analyzer API is running" });
});

// ── Global Error Handler ────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌ Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error", detail: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🔑 Gemini API Key: ${process.env.GEMINI_API_KEY ? "✅ Loaded" : "❌ Missing!"}`);
});
