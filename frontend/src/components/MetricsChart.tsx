import React, { useState, useEffect } from "react";

interface MetricsChartProps {
  label: string;
  data: number[];
  maxValue?: number;
  color?: "blue" | "emerald" | "amber" | "violet";
  timeRange?: "1h" | "24h" | "7d";
}

const colorMap = {
  blue: "bg-gradient-to-r from-blue-500 to-blue-400",
  emerald: "bg-gradient-to-r from-emerald-500 to-emerald-400",
  amber: "bg-gradient-to-r from-amber-500 to-amber-400",
  violet: "bg-gradient-to-r from-violet-500 to-violet-400",
};

export function MetricsChart({
  label,
  data,
  maxValue = 100,
  color = "blue",
  timeRange = "1h",
}: MetricsChartProps) {
  const maxDataValue = Math.max(...data, maxValue);
  const normalizedData = data.map((v) => (v / maxDataValue) * 100);

  const currentValue = data[data.length - 1];
  const avgValue = data.reduce((a, b) => a + b, 0) / data.length;

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <span className="text-xs text-slate-500">{timeRange}</span>
      </div>

      <div className="mb-3 flex items-baseline gap-1">
        <span className={`text-2xl font-bold bg-clip-text text-transparent ${colorMap[color]}`}>
          {currentValue.toFixed(1)}%
        </span>
        <span className="text-xs text-slate-500">avg {avgValue.toFixed(1)}%</span>
      </div>

      <div className="flex h-12 gap-1 items-end">
        {normalizedData.slice(-20).map((value, idx) => (
          <div
            key={idx}
            className={`flex-1 rounded-sm opacity-80 hover:opacity-100 transition ${colorMap[color]}`}
            style={{ height: `${Math.max(value, 5)}%` }}
            title={`${data[Math.max(0, data.length - 20 + idx)].toFixed(1)}%`}
          />
        ))}
      </div>
    </div>
  );
}
