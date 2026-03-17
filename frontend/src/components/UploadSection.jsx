// ============================================================
// UploadSection.jsx
// Handles syllabus upload (PDF or text) + job descriptions
// ============================================================
import React, { useRef, useState } from "react";
import {
  Upload, FileText, Plus, Trash2, Briefcase,
  BookOpen, AlertCircle, ChevronRight, Wand2
} from "lucide-react";

export default function UploadSection({
  syllabusText, setSyllabusText,
  jobDescriptions, setJobDescriptions,
  uploadedFile, onPdfUpload,
  onAnalyze, loading, error,
}) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState("upload"); // "upload" | "paste"

  // ── PDF drag & drop ──────────────────────────────────────
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type === "application/pdf") onPdfUpload(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) onPdfUpload(file);
  };

  // ── Job description management ───────────────────────────
  const addJob = () => setJobDescriptions([...jobDescriptions, ""]);
  const removeJob = (i) => setJobDescriptions(jobDescriptions.filter((_, idx) => idx !== i));
  const updateJob = (i, val) => {
    const updated = [...jobDescriptions];
    updated[i] = val;
    setJobDescriptions(updated);
  };

  const filledJobs = jobDescriptions.filter((j) => j.trim().length > 0);
  const canAnalyze = syllabusText.trim().length > 30 && filledJobs.length > 0 && !loading;

  return (
    <section className="max-w-5xl mx-auto space-y-6">

      {/* ── Syllabus Section ─────────────────────────────── */}
      <div className="glass rounded-2xl overflow-hidden fade-in-2">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-400/10 flex items-center justify-center">
            <BookOpen size={16} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">University Syllabus</h3>
            <p className="text-slate-500 text-xs">Upload a PDF or paste your curriculum text</p>
          </div>
          {/* Tab switcher */}
          <div className="ml-auto flex gap-1 p-1 bg-surface rounded-lg">
            {["upload", "paste"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-cyan-400/20 text-cyan-400"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {tab === "upload" ? "Upload PDF" : "Paste Text"}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === "upload" ? (
            // ── PDF Drop Zone ─────────────────────────────
            <div
              className={`drop-zone p-10 text-center cursor-pointer transition-all ${
                dragActive ? "active" : ""
              } ${uploadedFile ? "border-emerald-400/40 bg-emerald-400/5" : ""}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleFileInput}
              />

              {uploadedFile ? (
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-400/10 flex items-center justify-center mx-auto">
                    <FileText size={28} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-emerald-400 font-semibold">{uploadedFile.name}</p>
                    <p className="text-slate-500 text-sm mt-1">
                      {syllabusText.length.toLocaleString()} characters extracted
                    </p>
                  </div>
                  <p className="text-slate-600 text-xs">Click to replace</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center mx-auto">
                    <Upload size={28} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      Drop your syllabus PDF here
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      or <span className="text-cyan-400">browse files</span> · Max 20MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // ── Paste Text ────────────────────────────────
            <textarea
              value={syllabusText}
              onChange={(e) => setSyllabusText(e.target.value)}
              placeholder="Paste your course syllabus, curriculum outline, or course descriptions here…

Example:
CS301 - Data Structures & Algorithms
Topics: Arrays, Linked Lists, Binary Trees, Graph Algorithms, Dynamic Programming, Big-O Analysis...

CS401 - Machine Learning
Topics: Linear Regression, Neural Networks, SVM, Decision Trees, Model Evaluation..."
              className="w-full h-48 bg-surface border border-border/50 rounded-xl text-slate-300 placeholder-slate-600 p-4 focus:border-cyan-400/50 transition-colors"
            />
          )}

          {/* Character count */}
          {syllabusText && (
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {syllabusText.length.toLocaleString()} characters ready for AI analysis
            </div>
          )}
        </div>
      </div>

      {/* ── Job Descriptions Section ─────────────────────── */}
      <div className="glass rounded-2xl overflow-hidden fade-in-3">
        <div className="px-6 py-4 border-b border-border/50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-400/10 flex items-center justify-center">
            <Briefcase size={16} className="text-violet-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Job Descriptions</h3>
            <p className="text-slate-500 text-xs">
              Add 1–5 job postings to analyze market demand
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs font-mono text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full">
              {filledJobs.length} / {jobDescriptions.length} filled
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {jobDescriptions.map((desc, i) => (
            <div key={i} className="group relative">
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-violet-400">
                      JOB_POSTING_{String(i + 1).padStart(2, "0")}
                    </span>
                    {jobDescriptions.length > 1 && (
                      <button
                        onClick={() => removeJob(i)}
                        className="text-slate-600 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <textarea
                    value={desc}
                    onChange={(e) => updateJob(i, e.target.value)}
                    placeholder={`Paste job description ${i + 1} here…\n\nExample:\nSoftware Engineer — Requirements: Python, React, Docker, Kubernetes, AWS, CI/CD, REST APIs, PostgreSQL, Git, Agile methodology, microservices architecture…`}
                    className="w-full h-36 bg-surface border border-border/50 rounded-xl text-slate-300 placeholder-slate-600 p-4 transition-colors"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Add job button */}
          {jobDescriptions.length < 5 && (
            <button
              onClick={addJob}
              className="w-full py-3 rounded-xl border border-dashed border-violet-400/20 text-violet-400/60 hover:text-violet-400 hover:border-violet-400/40 hover:bg-violet-400/5 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
            >
              <Plus size={16} />
              Add Another Job Description
            </button>
          )}
        </div>
      </div>

      {/* ── Error ────────────────────────────────────────── */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 fade-in">
          <AlertCircle size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
          <p className="text-rose-300 text-sm">{error}</p>
        </div>
      )}

      {/* ── Analyze Button ───────────────────────────────── */}
      <div className="flex justify-center fade-in-4 pb-4">
        <button
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className="btn-primary flex items-center gap-3 text-base px-10 py-4"
        >
          <Wand2 size={20} />
          Analyze with Gemini AI
          <ChevronRight size={18} className="opacity-70" />
        </button>
      </div>
    </section>
  );
}
