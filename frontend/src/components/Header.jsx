// ============================================================
// Header.jsx
// ============================================================
import React from "react";
import { BrainCircuit, RotateCcw } from "lucide-react";

export default function Header({ onReset }) {
  return (
    <header className="relative z-20 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center glow-cyan">
              <BrainCircuit size={22} className="text-white" />
            </div>
            <div className="absolute inset-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 opacity-30 blur-md" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              Curriculum<span className="text-cyan-400"> Gap</span> Analyzer
            </h1>
            <p className="text-xs text-slate-500 font-mono">Powered by Google Gemini AI</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-mono">Gemini Pro</span>
          </div>

          {onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white border border-border hover:border-cyan-400/30 transition-all duration-200"
            >
              <RotateCcw size={14} />
              New Analysis
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
