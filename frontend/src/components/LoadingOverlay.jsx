// ============================================================
// LoadingOverlay.jsx — Full-screen AI loading state
// ============================================================
import React from "react";
import { BrainCircuit } from "lucide-react";

const STEPS = [
  "Connecting to Google Gemini AI…",
  "Extracting syllabus skills with Gemini Pro…",
  "Analyzing job market demands…",
  "Computing skill gaps and coverage…",
  "Generating personalized recommendations…",
];

export default function LoadingOverlay({ step }) {
  const stepIndex = STEPS.indexOf(step);
  const progress = stepIndex >= 0 ? Math.round(((stepIndex + 1) / STEPS.length) * 100) : 10;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/90 backdrop-blur-sm">
      <div className="glass rounded-3xl p-10 max-w-md w-full mx-4 text-center border border-cyan-400/10">
        {/* Animated logo */}
        <div className="relative flex items-center justify-center w-20 h-20 mx-auto mb-8">
          {/* Orbiting rings */}
          <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20 animate-spin" style={{ animationDuration: "3s" }} />
          <div className="absolute inset-2 rounded-full border-2 border-violet-400/20 animate-spin" style={{ animationDuration: "2s", animationDirection: "reverse" }} />
          {/* Center icon */}
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center glow-cyan">
            <BrainCircuit size={24} className="text-white" />
          </div>
        </div>

        <h3 className="text-white font-bold text-xl mb-2">
          AI Analysis in Progress
        </h3>
        <p className="text-cyan-400 text-sm font-mono mb-6 min-h-[20px] transition-all duration-500">
          {step || "Initializing…"}
        </p>

        {/* Progress bar */}
        <div className="progress-bar mb-3">
          <div
            className="progress-fill transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Steps checklist */}
        <div className="mt-6 space-y-2 text-left">
          {STEPS.map((s, i) => {
            const done = i < stepIndex;
            const active = i === stepIndex;
            return (
              <div key={s} className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs transition-all duration-300 ${
                    done
                      ? "bg-emerald-400/20 text-emerald-400"
                      : active
                      ? "bg-cyan-400/20 text-cyan-400 animate-pulse"
                      : "bg-border text-transparent"
                  }`}
                >
                  {done ? "✓" : active ? "●" : "○"}
                </div>
                <span
                  className={`text-xs font-mono transition-all duration-300 ${
                    done ? "text-emerald-400/70" : active ? "text-cyan-400" : "text-slate-600"
                  }`}
                >
                  {s}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
