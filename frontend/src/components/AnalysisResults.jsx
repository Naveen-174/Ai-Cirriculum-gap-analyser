// ============================================================
// AnalysisResults.jsx — Full results dashboard
// ============================================================
import React, { useState } from "react";
import SummaryCards from "./SummaryCards.jsx";
import CoverageChart from "./CoverageChart.jsx";
import DemandBarChart from "./DemandBarChart.jsx";
import SkillCards from "./SkillCards.jsx";
import Recommendations from "./Recommendations.jsx";
import { RotateCcw, Download } from "lucide-react";

export default function AnalysisResults({ results, onReset }) {
  const { summary, chartData, missing, matching, extra, rankedMissing, recommendations } = results;

  const handleExport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      summary,
      recommendations,
      missingSkills: missing,
      matchingSkills: matching,
      extraSkills: extra,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `curriculum-gap-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-8 space-y-8">
      {/* ── Top bar ─────────────────────────────────────── */}
      <div className="flex items-center justify-between fade-in">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Analysis <span className="gradient-text">Complete</span>
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Gemini AI analyzed your curriculum against {summary.jobSkillCount} unique market skills
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white border border-border hover:border-cyan-400/30 transition-all"
          >
            <Download size={14} />
            Export
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20 border border-cyan-400/20 transition-all"
          >
            <RotateCcw size={14} />
            New Analysis
          </button>
        </div>
      </div>

      {/* ── Summary Cards ───────────────────────────────── */}
      <SummaryCards summary={summary} />

      {/* ── Charts Row ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CoverageChart data={chartData.pie} summary={summary} />
        <DemandBarChart data={chartData.bar} />
      </div>

      {/* ── Skill Cards ─────────────────────────────────── */}
      <SkillCards missing={missing} matching={matching} extra={extra} rankedMissing={rankedMissing} />

      {/* ── Recommendations ─────────────────────────────── */}
      <Recommendations recommendations={recommendations} />
    </div>
  );
}
