// ============================================================
// HeroSection.jsx
// ============================================================
import React from "react";
import { Sparkles, Target, TrendingUp, Zap } from "lucide-react";

const stats = [
  { icon: Target, label: "Skill Gap Detection", value: "AI-Powered", color: "cyan" },
  { icon: TrendingUp, label: "Job Market Alignment", value: "Real-Time", color: "violet" },
  { icon: Zap, label: "Insights Generated", value: "Instant", color: "rose" },
];

export default function HeroSection() {
  return (
    <section className="py-16 text-center fade-in">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20 mb-8">
        <Sparkles size={14} className="text-cyan-400" />
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
          Google Gemini Pro · AI-Powered Analysis
        </span>
      </div>

      {/* Headline */}
      <h2 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
        <span className="text-white">Bridge the Gap Between</span>
        <br />
        <span className="gradient-text text-glow-cyan">Academia & Industry</span>
      </h2>

      <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
        Upload your university syllabus and paste job descriptions. Our AI extracts, compares, and
        ranks the skills you&apos;re missing — so you can focus on what matters.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {stats.map(({ icon: Icon, label, value, color }, i) => (
          <div
            key={label}
            className={`glass glass-hover rounded-2xl p-5 fade-in-${i + 1}`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                color === "cyan"
                  ? "bg-cyan-400/10 text-cyan-400"
                  : color === "violet"
                  ? "bg-violet-400/10 text-violet-400"
                  : "bg-rose-400/10 text-rose-400"
              }`}
            >
              <Icon size={20} />
            </div>
            <div className="text-white font-bold text-lg">{value}</div>
            <div className="text-slate-500 text-sm mt-1">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
