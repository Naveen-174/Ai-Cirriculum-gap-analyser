// ============================================================
// SummaryCards.jsx — Top-level KPI summary row
// ============================================================
import React from "react";
import { Target, XCircle, CheckCircle2, BookMarked, TrendingUp } from "lucide-react";

export default function SummaryCards({ summary }) {
  const {
    coveragePercent,
    matchingCount,
    missingCount,
    extraCount,
    syllabusSkillCount,
    jobSkillCount,
  } = summary;

  const cards = [
    {
      label: "Coverage Score",
      value: `${coveragePercent}%`,
      sub: "of job skills covered",
      icon: Target,
      color: "cyan",
      big: true,
    },
    {
      label: "Matching Skills",
      value: matchingCount,
      sub: "skills already covered",
      icon: CheckCircle2,
      color: "emerald",
    },
    {
      label: "Missing Skills",
      value: missingCount,
      sub: "gaps to address",
      icon: XCircle,
      color: "rose",
    },
    {
      label: "Extra Skills",
      value: extraCount,
      sub: "beyond job demands",
      icon: BookMarked,
      color: "violet",
    },
    {
      label: "Job Market Skills",
      value: jobSkillCount,
      sub: "unique skills found",
      icon: TrendingUp,
      color: "amber",
    },
  ];

  const colorMap = {
    cyan: { bg: "bg-cyan-400/10", text: "text-cyan-400", border: "border-cyan-400/20", glow: "glow-cyan" },
    emerald: { bg: "bg-emerald-400/10", text: "text-emerald-400", border: "border-emerald-400/20", glow: "" },
    rose: { bg: "bg-rose-400/10", text: "text-rose-400", border: "border-rose-400/20", glow: "glow-rose" },
    violet: { bg: "bg-violet-400/10", text: "text-violet-400", border: "border-violet-400/20", glow: "glow-violet" },
    amber: { bg: "bg-amber-400/10", text: "text-amber-400", border: "border-amber-400/20", glow: "" },
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 fade-in-1">
      {cards.map(({ label, value, sub, icon: Icon, color, big }, i) => {
        const c = colorMap[color];
        return (
          <div
            key={label}
            className={`glass glass-hover rounded-2xl p-5 border ${c.border} fade-in-${i + 1} ${
              big ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={c.text} />
            </div>
            <div className={`text-3xl font-bold ${c.text} mb-1 leading-none`}>{value}</div>
            <div className="text-white text-sm font-medium">{label}</div>
            <div className="text-slate-500 text-xs mt-1">{sub}</div>

            {/* Coverage progress bar */}
            {big && (
              <div className="mt-3 progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${coveragePercent}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
