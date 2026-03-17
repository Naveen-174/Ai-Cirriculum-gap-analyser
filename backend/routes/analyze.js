// ============================================================
// Analyze Route
// POST /api/analyze — runs full Gemini-powered gap analysis
// ============================================================
import express from "express";
import { analyzeGap } from "../controllers/analyzeController.js";

const router = express.Router();

router.post("/analyze", analyzeGap);

export default router;
