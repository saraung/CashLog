"use client";

import { ArrowRight } from "lucide-react";
import { Expense } from "@/types";
import { formatCurrency, getRelativeTime } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";

interface RecentExpensesProps {
  expenses: Expense[];
  loading: boolean;
}

export function RecentExpenses({ expenses, loading }: RecentExpensesProps) {
  const recent = expenses.slice(0, 6);

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
          <p className="text-xs text-zinc-500 mt-0.5">Latest 6 transactions</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
          View all
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-1">
        {loading ? (
          [...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5">
              <Skeleton className="w-8 h-8 rounded-xl" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))
        ) : recent.length === 0 ? (
          <p className="text-sm text-zinc-600 text-center py-6">No recent expenses</p>
        ) : (
          recent.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors group"
            >
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center shrink-0">
                <span className="text-base">{categoryEmoji(expense.category)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{expense.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge category={expense.category} className="text-[10px] px-1.5 py-0" />
                  <span className="text-xs text-zinc-600">{getRelativeTime(expense.date)}</span>
                </div>
              </div>
              <span className="text-sm font-semibold text-white tabular-nums shrink-0">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function categoryEmoji(cat: string): string {
  const map: Record<string, string> = {
    Food: "🍔",
    Transport: "🚗",
    Housing: "🏠",
    Entertainment: "🎬",
    Healthcare: "💊",
    Shopping: "🛍️",
    Education: "📚",
    Others: "📌",
  };
  return map[cat] || "💸";
}
