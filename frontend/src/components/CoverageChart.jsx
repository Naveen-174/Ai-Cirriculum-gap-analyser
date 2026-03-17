// ============================================================
// CoverageChart.jsx — Recharts PieChart skill coverage
// ============================================================
import React from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="glass px-4 py-3 rounded-xl border border-cyan-400/20">
      <p className="text-white font-semibold text-sm">{name}</p>
      <p className="text-cyan-400 font-mono text-lg">{value} skills</p>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap justify-center gap-4 mt-4">
    {payload.map((entry) => (
      <div key={entry.value} className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ background: entry.color }} />
        <span className="text-slate-400 text-xs">{entry.value}</span>
      </div>
    ))}
  </div>
);

export default function CoverageChart({ data, summary }) {
  return (
    <div className="glass rounded-2xl p-6 border border-border/50 fade-in-2">
      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg">Skill Coverage</h3>
        <p className="text-slate-500 text-sm">
          How well your syllabus covers job market requirements
        </p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
                opacity={0.9}
                style={{ filter: `drop-shadow(0 0 8px ${entry.color}60)` }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
          {/* Center label */}
        </PieChart>
      </ResponsiveContainer>

      {/* Center coverage % overlay */}
      <div className="text-center -mt-16 mb-12 pointer-events-none">
        <div className="text-4xl font-bold text-cyan-400 text-glow-cyan">
          {summary.coveragePercent}%
        </div>
        <div className="text-slate-500 text-xs">coverage</div>
      </div>
    </div>
  );
}
