"use client";

import { TrendingUp, Calendar, Tag, Receipt } from "lucide-react";
import { Expense } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { StatCardSkeleton } from "@/components/ui/Skeleton";

interface StatsCardsProps {
  expenses: Expense[];
  loading: boolean;
}

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ElementType;
  gradient: string;
  iconBg: string;
}

function StatCard({ label, value, subtext, icon: Icon, gradient, iconBg }: StatCardProps) {
  return (
    <div className="glass-card p-5 hover:bg-white/[0.07] transition-all duration-200 group cursor-default">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{label}</p>
          <p className={`text-2xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
            {value}
          </p>
          <p className="text-xs text-zinc-500">{subtext}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}

export function StatsCards({ expenses, loading }: StatsCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
    );
  }

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  // This month
  const now = new Date();
  const thisMonthExpenses = expenses.filter((e) => {
    const d = new Date(e.date + "T00:00:00");
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const thisMonthTotal = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Highest category
  const categoryTotals: Record<string, number> = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  const stats: StatCardProps[] = [
    {
      label: "Total Expenses",
      value: formatCurrency(totalAmount),
      subtext: `${expenses.length} transactions`,
      icon: TrendingUp,
      gradient: "from-emerald-400 to-teal-400",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    },
    {
      label: "This Month",
      value: formatCurrency(thisMonthTotal),
      subtext: `${thisMonthExpenses.length} this month`,
      icon: Calendar,
      gradient: "from-blue-400 to-cyan-400",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    },
    {
      label: "Top Category",
      value: topCategory ? topCategory[0] : "—",
      subtext: topCategory ? formatCurrency(topCategory[1]) : "No data",
      icon: Tag,
      gradient: "from-violet-400 to-purple-400",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      label: "Avg per Transaction",
      value: expenses.length ? formatCurrency(totalAmount / expenses.length) : "₹0",
      subtext: "Across all expenses",
      icon: Receipt,
      gradient: "from-amber-400 to-orange-400",
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
