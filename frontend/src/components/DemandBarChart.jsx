// ============================================================
// DemandBarChart.jsx — Missing skill frequency bar chart
// ============================================================
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass px-4 py-3 rounded-xl border border-rose-400/20">
      <p className="text-white font-semibold text-sm">{payload[0]?.payload?.fullSkill || label}</p>
      <p className="text-rose-400 font-mono">
        Found in <span className="text-lg font-bold">{payload[0].value}</span> job posting{payload[0].value !== 1 ? "s" : ""}
      </p>
    </div>
  );
};

// Gradient from rose → violet based on index
const getBarColor = (index, total) => {
  const ratio = index / Math.max(total - 1, 1);
  // Interpolate from #f43f5e (rose) to #a78bfa (violet)
  return ratio < 0.5
    ? `hsl(${350 - ratio * 60}, 90%, 65%)`
    : `hsl(${290 + (ratio - 0.5) * 60}, 80%, 70%)`;
};

export default function DemandBarChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="glass rounded-2xl p-6 border border-border/50 flex items-center justify-center fade-in-3">
        <p className="text-slate-500 text-sm">No missing skills data to display.</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 border border-border/50 fade-in-3">
      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg">Missing Skills Demand</h3>
        <p className="text-slate-500 text-sm">
          Top skills ranked by frequency in job postings
        </p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 50 }}
          barCategoryGap="25%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(34, 211, 238, 0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="skill"
            tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }}
            angle={-40}
            textAnchor="end"
            interval={0}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(34, 211, 238, 0.04)" }} />
          <Bar dataKey="frequency" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getBarColor(index, data.length)}
                style={{ filter: `drop-shadow(0 0 6px ${getBarColor(index, data.length)}60)` }}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
