// ============================================================
// App.jsx — Root component, manages global state
// ============================================================
import React, { useState } from "react";
import Header from "./components/Header.jsx";
import UploadSection from "./components/UploadSection.jsx";
import AnalysisResults from "./components/AnalysisResults.jsx";
import LoadingOverlay from "./components/LoadingOverlay.jsx";
import HeroSection from "./components/HeroSection.jsx";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export default function App() {
  // ── Input State ──────────────────────────────────────────
  const [syllabusText, setSyllabusText] = useState("");
  const [jobDescriptions, setJobDescriptions] = useState([""]);
  const [uploadedFile, setUploadedFile] = useState(null);

  // ── UI State ─────────────────────────────────────────────
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [error, setError] = useState(null);

  // ── Results State ─────────────────────────────────────────
  const [results, setResults] = useState(null);

  // ── Upload PDF handler ───────────────────────────────────
  const handlePdfUpload = async (file) => {
    setUploadedFile(file);
    setError(null);
    setLoadingStep("Parsing PDF with pdf-parse…");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("syllabus", file);

      const { data } = await axios.post(`${API_BASE}/upload-syllabus`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSyllabusText(data.text);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to parse PDF. Try pasting text manually.");
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  // ── Analyze handler ──────────────────────────────────────
  const handleAnalyze = async () => {
    setError(null);
    setResults(null);

    const validJobs = jobDescriptions.filter((j) => j.trim().length > 20);
    if (!syllabusText.trim() || syllabusText.trim().length < 30) {
      setError("Please provide a syllabus (upload PDF or paste text).");
      return;
    }
    if (validJobs.length === 0) {
      setError("Please add at least one meaningful job description.");
      return;
    }

    setLoading(true);
    setLoadingStep("Connecting to Google Gemini AI…");

    try {
      // Simulate step progress for UX
      setTimeout(() => setLoadingStep("Extracting syllabus skills with Gemini Pro…"), 1500);
      setTimeout(() => setLoadingStep("Analyzing job market demands…"), 4000);
      setTimeout(() => setLoadingStep("Computing skill gaps and coverage…"), 7000);
      setTimeout(() => setLoadingStep("Generating personalized recommendations…"), 9000);

      const { data } = await axios.post(`${API_BASE}/analyze`, {
        syllabusText,
        jobDescriptions: validJobs,
      });

      setResults(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.response?.data?.error ||
        "Analysis failed. Ensure the backend is running and GEMINI_API_KEY is set."
      );
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  const handleReset = () => {
    setResults(null);
    setSyllabusText("");
    setJobDescriptions([""]);
    setUploadedFile(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-void grid-bg font-display">
      {/* Background ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-cyan-500 opacity-[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-violet-500 opacity-[0.04] rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-rose-500 opacity-[0.02] rounded-full blur-3xl" />
      </div>

      <Header onReset={results ? handleReset : null} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {!results ? (
          <>
            <HeroSection />
            <UploadSection
              syllabusText={syllabusText}
              setSyllabusText={setSyllabusText}
              jobDescriptions={jobDescriptions}
              setJobDescriptions={setJobDescriptions}
              uploadedFile={uploadedFile}
              onPdfUpload={handlePdfUpload}
              onAnalyze={handleAnalyze}
              loading={loading}
              error={error}
            />
          </>
        ) : (
          <AnalysisResults results={results} onReset={handleReset} />
        )}
      </main>

      {loading && <LoadingOverlay step={loadingStep} />}
    </div>
  );
}
