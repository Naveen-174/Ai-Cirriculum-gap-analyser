// ============================================================
// Recommendations.jsx — Actionable learning roadmap
// ============================================================
import React from "react";
import { Rocket, ExternalLink, Flame, TrendingUp, Minus } from "lucide-react";

const priorityConfig = {
  high: {
    label: "High Priority",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "border-rose-400/25",
    dot: "bg-rose-400",
    icon: Flame,
  },
  medium: {
    label: "Medium",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/25",
    dot: "bg-amber-400",
    icon: TrendingUp,
  },
  low: {
    label: "Low Priority",
    color: "text-slate-400",
    bg: "bg-slate-400/10",
    border: "border-slate-400/20",
    dot: "bg-slate-500",
    icon: Minus,
  },
};

function RecommendationCard({ rec, index }) {
  const p = priorityConfig[rec.priority] || priorityConfig.low;
  const PIcon = p.icon;

  return (
    <div
      className={`glass glass-hover rounded-2xl p-5 border ${p.border} fade-in-${Math.min(index + 1, 6)}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${p.dot} animate-pulse`} />
          <h4 className="text-white font-semibold text-sm capitalize truncate">{rec.skill}</h4>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${p.bg} ${p.color}`}>
          <PIcon size={10} />
          {p.label}
        </div>
      </div>

      {/* Frequency */}
      <div className="flex items-center gap-1 mb-3">
        <div className="flex gap-0.5">
          {Array.from({ length: Math.min(rec.frequency, 5) }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-sm ${p.dot} opacity-${80 - i * 15}`} />
          ))}
          {Array.from({ length: Math.max(0, 5 - rec.frequency) }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-sm bg-border" />
          ))}
        </div>
        <span className="text-slate-500 text-xs ml-1">
          in {rec.frequency} job{rec.frequency !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Action */}
      <p className="text-slate-400 text-xs leading-relaxed">{rec.action}</p>
    </div>
  );
}

export default function Recommendations({ recommendations }) {
  if (!recommendations || recommendations.length === 0) return null;

  const highPriority = recommendations.filter((r) => r.priority === "high");
  const otherPriority = recommendations.filter((r) => r.priority !== "high");

  return (
    <section className="fade-in-5">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
          <Rocket size={18} className="text-white" />
        </div>
        <div>
          <h3 className="text-white font-bold text-xl">Learning Roadmap</h3>
          <p className="text-slate-500 text-sm">
            Personalized actions to close your skill gaps — fastest path to job-readiness
          </p>
        </div>
      </div>

      {/* Quick summary pill row */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs font-mono text-slate-400 px-3 py-1.5 bg-surface rounded-full border border-border">
          📚 Focus on:
        </span>
        {highPriority.slice(0, 4).map((r) => (
          <span
            key={r.skill}
            className="text-xs font-mono text-cyan-400 px-3 py-1.5 bg-cyan-400/10 rounded-full border border-cyan-400/20 capitalize"
          >
            {r.skill}
          </span>
        ))}
        {recommendations.length > 4 && (
          <span className="text-xs font-mono text-slate-500 px-3 py-1.5 bg-surface rounded-full border border-border">
            +{recommendations.length - 4} more
          </span>
        )}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((rec, i) => (
          <RecommendationCard key={rec.skill} rec={rec} index={i} />
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-cyan-400/5 to-violet-400/5 border border-cyan-400/10 text-center">
        <p className="text-slate-400 text-sm">
          💡 <span className="text-white font-medium">Pro tip:</span> Start with high-priority skills
          — they appear most frequently in job postings and will have the biggest impact on your
          employability.
        </p>
      </div>
    </section>
  );
}
