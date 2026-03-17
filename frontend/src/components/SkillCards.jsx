// ============================================================
// SkillCards.jsx — Three skill category panels
// ============================================================
import React, { useState } from "react";
import { XCircle, CheckCircle2, BookMarked, ChevronDown, ChevronUp, Flame } from "lucide-react";

const PILL_LIMIT = 20;

function SkillPill({ skill, color, frequency }) {
  const colorMap = {
    rose: "bg-rose-400/10 text-rose-300 border border-rose-400/20 hover:bg-rose-400/20",
    emerald: "bg-emerald-400/10 text-emerald-300 border border-emerald-400/20 hover:bg-emerald-400/20",
    violet: "bg-violet-400/10 text-violet-300 border border-violet-400/20 hover:bg-violet-400/20",
  };
  return (
    <span className={`skill-pill ${colorMap[color]}`}>
      {skill}
      {frequency && frequency > 1 && (
        <span className="ml-2 flex items-center gap-1 opacity-70">
          <Flame size={10} className="text-amber-400" />
          <span className="text-amber-400 text-[10px]">{frequency}</span>
        </span>
      )}
    </span>
  );
}

function SkillPanel({ title, subtitle, skills, color, icon: Icon, rankedMissing }) {
  const [expanded, setExpanded] = useState(false);
  const displayed = expanded ? skills : skills.slice(0, PILL_LIMIT);
  const hasMore = skills.length > PILL_LIMIT;

  // Build frequency map from rankedMissing
  const freqMap = {};
  if (rankedMissing) {
    rankedMissing.forEach(({ skill, frequency }) => { freqMap[skill] = frequency; });
  }

  const colorMap = {
    rose: { header: "border-rose-400/20", icon: "bg-rose-400/10 text-rose-400", count: "text-rose-400 bg-rose-400/10" },
    emerald: { header: "border-emerald-400/20", icon: "bg-emerald-400/10 text-emerald-400", count: "text-emerald-400 bg-emerald-400/10" },
    violet: { header: "border-violet-400/20", icon: "bg-violet-400/10 text-violet-400", count: "text-violet-400 bg-violet-400/10" },
  };
  const c = colorMap[color];

  return (
    <div className={`glass rounded-2xl overflow-hidden border ${c.header}`}>
      <div className={`px-6 py-4 border-b ${c.header} flex items-center gap-3`}>
        <div className={`w-9 h-9 rounded-xl ${c.icon} flex items-center justify-center`}>
          <Icon size={18} />
        </div>
        <div className="flex-1">
          <h3 className="text-white font-semibold">{title}</h3>
          <p className="text-slate-500 text-xs">{subtitle}</p>
        </div>
        <span className={`text-sm font-bold font-mono px-3 py-1 rounded-full ${c.count}`}>
          {skills.length}
        </span>
      </div>

      <div className="p-6">
        {skills.length === 0 ? (
          <p className="text-slate-600 text-sm italic">None identified.</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {displayed.map((skill) => (
                <SkillPill
                  key={skill}
                  skill={skill}
                  color={color}
                  frequency={freqMap[skill]}
                />
              ))}
            </div>

            {hasMore && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-4 flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                {expanded ? (
                  <><ChevronUp size={14} /> Show less</>
                ) : (
                  <><ChevronDown size={14} /> Show {skills.length - PILL_LIMIT} more</>
                )}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function SkillCards({ missing, matching, extra, rankedMissing }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 fade-in-4">
      <SkillPanel
        title="Missing Skills"
        subtitle="In job market but not your syllabus"
        skills={missing}
        color="rose"
        icon={XCircle}
        rankedMissing={rankedMissing}
      />
      <SkillPanel
        title="Matching Skills"
        subtitle="Covered by both syllabus & jobs"
        skills={matching}
        color="emerald"
        icon={CheckCircle2}
      />
      <SkillPanel
        title="Extra Skills"
        subtitle="In syllabus but not in job postings"
        skills={extra}
        color="violet"
        icon={BookMarked}
      />
    </div>
  );
}
