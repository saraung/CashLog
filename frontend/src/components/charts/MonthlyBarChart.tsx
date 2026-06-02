"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Expense } from "@/types";
import { formatCurrency, getMonthName } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

interface MonthlyBarChartProps {
  expenses: Expense[];
  loading: boolean;
}

function buildMonthlyData(expenses: Expense[]) {
  const monthMap: Record<string, number> = {};
  expenses.forEach((e) => {
    const month = e.date.substring(0, 7); // "YYYY-MM"
    monthMap[month] = (monthMap[month] || 0) + e.amount;
  });

  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-8) // last 8 months
    .map(([month, amount]) => ({
      month: getMonthName(month),
      amount: Math.round(amount),
    }));
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-xs text-zinc-400 mb-1">{label}</p>
        <p className="text-sm font-semibold text-white">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export function MonthlyBarChart({ expenses, loading }: MonthlyBarChartProps) {
  const data = buildMonthlyData(expenses);

  return (
    <div className="glass-card p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Monthly Spending</h3>
        <p className="text-xs text-zinc-500 mt-0.5">Last 8 months overview</p>
      </div>

      {loading ? (
        <div className="space-y-2">
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      ) : data.length === 0 ? (
        <div className="h-40 flex items-center justify-center">
          <p className="text-zinc-600 text-sm">No data to display</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} barSize={28}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "#71717a", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#71717a", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
            <Bar
              dataKey="amount"
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
            />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
