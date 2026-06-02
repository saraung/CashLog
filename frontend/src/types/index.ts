export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  note?: string | null;
  date: string;
  created_at: string;
}

export interface ExpenseCreate {
  title: string;
  amount: number;
  category: string;
  note?: string;
  date: string;
}

export interface ExpenseUpdate {
  title?: string;
  amount?: number;
  category?: string;
  note?: string;
  date?: string;
}

export interface MonthlySummary {
  total_spent: number;
  by_category: Record<string, number>;
}

export interface FilterParams {
  title?: string;
  category?: string;
  from_date?: string;
  to_date?: string;
}

export const CATEGORIES = [
  "Food",
  "Transport",
  "Housing",
  "Entertainment",
  "Healthcare",
  "Shopping",
  "Education",
  "Others",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  Food: "#10b981",
  Transport: "#3b82f6",
  Housing: "#8b5cf6",
  Entertainment: "#f59e0b",
  Healthcare: "#ef4444",
  Shopping: "#ec4899",
  Education: "#06b6d4",
  Others: "#6b7280",
};

export const CATEGORY_BG: Record<string, string> = {
  Food: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Transport: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Housing: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  Entertainment: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Healthcare: "bg-red-500/15 text-red-400 border-red-500/30",
  Shopping: "bg-pink-500/15 text-pink-400 border-pink-500/30",
  Education: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  Others: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
};
