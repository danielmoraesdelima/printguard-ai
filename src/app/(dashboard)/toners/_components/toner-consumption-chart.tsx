"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ConsumptionDataPoint {
  month: string;
  replacements: number;
  label: string;
}

interface ConsumptionTooltipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}

function ConsumptionTooltip({ active, payload, label }: ConsumptionTooltipProps) {
  if (!active || !payload?.length) return null;
  const count = payload[0]?.value ?? 0;

  return (
    <div className="rounded-lg border border-border/40 bg-card px-3 py-2.5 shadow-lg text-xs min-w-[120px]">
      <p className="font-semibold text-foreground mb-1 pb-1 border-b border-border/40">{label}</p>
      <div className="flex items-center justify-between gap-4 text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2 rounded-sm bg-[#4f83e3]" />
          Reposições
        </span>
        <span className="text-foreground font-semibold tabular-nums">{count}</span>
      </div>
    </div>
  );
}

interface TonerConsumptionChartProps {
  data: ConsumptionDataPoint[];
}

export function TonerConsumptionChart({ data }: TonerConsumptionChartProps) {
  const maxVal = Math.max(...data.map((d) => d.replacements));

  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={160}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255,255,255,0.05)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: "#71717a" }}
          tickLine={false}
          axisLine={false}
          dy={4}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#71717a" }}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={28}
        />
        <Tooltip
          content={<ConsumptionTooltip />}
          cursor={{ fill: "rgba(255,255,255,0.04)" }}
        />
        <Bar dataKey="replacements" radius={[3, 3, 0, 0]} maxBarSize={40}>
          {data.map((entry) => (
            <Cell
              key={entry.month}
              fill={
                entry.replacements === maxVal
                  ? "#4f83e3"
                  : "rgba(79,131,227,0.4)"
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
