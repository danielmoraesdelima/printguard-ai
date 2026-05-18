"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// Last 6 months of usage for the demo IT-manager profile (user-02).
// Derived from MOCK_MONTHLY_TRENDS × 0.002318 fraction, all P&B (TI dept = 0% color).
const CHART_DATA = [
  { month: "Dez", pages: 89, quota: 500 },
  { month: "Jan", pages: 84, quota: 500 },
  { month: "Fev", pages: 116, quota: 500 },
  { month: "Mar", pages: 146, quota: 500 },
  { month: "Abr", pages: 128, quota: 500 },
  { month: "Mai", pages: 112, quota: 500 },
];

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const pages = payload[0]?.value ?? 0;
  return (
    <div className="rounded-lg border border-border/40 bg-card px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      <div className="flex items-center justify-between gap-4 text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2 rounded-sm bg-[#4f83e3]" />
          P&B
        </span>
        <span className="text-foreground font-semibold tabular-nums">{pages}</span>
      </div>
    </div>
  );
}

export function ProfileMonthlyChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={CHART_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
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
          width={30}
          domain={[0, 200]}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
        <ReferenceLine y={500} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" label="" />
        <Bar dataKey="pages" fill="#4f83e3" fillOpacity={0.8} radius={[3, 3, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  );
}
