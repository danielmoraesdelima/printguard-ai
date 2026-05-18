"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { MonthlyTrend } from "@/types";

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

interface TrendTooltipProps {
  active?: boolean;
  payload?: Array<{ value?: number; payload?: { cost?: number } }>;
  label?: string;
}

function TrendTooltip({ active, payload, label }: TrendTooltipProps) {
  if (!active || !payload?.length) return null;

  const bw = payload[0]?.value ?? 0;
  const color = payload[1]?.value ?? 0;
  const total = bw + color;
  const cost = payload[0]?.payload?.cost;

  return (
    <div className="rounded-lg border border-border/40 bg-card px-3 py-2.5 shadow-lg text-xs min-w-[140px]">
      <p className="font-semibold text-foreground mb-2 pb-1.5 border-b border-border/40">{label}</p>
      <div className="flex flex-col gap-1 text-muted-foreground">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-sm bg-[#4f83e3]" />
            P&B
          </span>
          <span className="text-foreground font-medium tabular-nums">
            {bw.toLocaleString("pt-BR")}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-sm bg-[#a78bfa]" />
            Cor
          </span>
          <span className="text-foreground font-medium tabular-nums">
            {color.toLocaleString("pt-BR")}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 pt-1 mt-0.5 border-t border-border/40">
          <span>Total</span>
          <span className="text-foreground font-semibold tabular-nums">
            {total.toLocaleString("pt-BR")}
          </span>
        </div>
        {cost !== undefined && (
          <div className="flex items-center justify-between gap-4">
            <span>Custo</span>
            <span className="text-foreground tabular-nums">
              R$ {cost.toLocaleString("pt-BR")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Custom Legend ────────────────────────────────────────────────────────────

function TrendLegend() {
  return (
    <div className="flex items-center justify-end gap-4 px-4 pb-1 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="inline-block h-[2px] w-4 rounded-full bg-[#4f83e3]" />
        Preto &amp; Branco
      </span>
      <span className="flex items-center gap-1.5">
        <span className="inline-block h-[2px] w-4 rounded-full bg-[#a78bfa]" />
        Colorido
      </span>
    </div>
  );
}

// ─── Chart ────────────────────────────────────────────────────────────────────

interface MonthlyTrendChartProps {
  data: MonthlyTrend[];
}

export function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  return (
    <div className="h-full w-full flex flex-col gap-2">
      <TrendLegend />
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="grad-bw" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f83e3" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#4f83e3" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad-color" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
              </linearGradient>
            </defs>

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
              tickFormatter={(v: number) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v)
              }
              width={34}
            />
            <Tooltip
              content={<TrendTooltip />}
              cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="bw_pages"
              name="P&B"
              stackId="1"
              stroke="#4f83e3"
              strokeWidth={1.5}
              fill="url(#grad-bw)"
              dot={false}
              activeDot={{ r: 3, fill: "#4f83e3", strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="color_pages"
              name="Cor"
              stackId="1"
              stroke="#a78bfa"
              strokeWidth={1.5}
              fill="url(#grad-color)"
              dot={false}
              activeDot={{ r: 3, fill: "#a78bfa", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
