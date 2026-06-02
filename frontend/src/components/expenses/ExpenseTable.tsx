"use client";

import { useState } from "react";
import { Pencil, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { Expense } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";

interface ExpenseTableProps {
  expenses: Expense[];
  loading: boolean;
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => Promise<void>;
  onAdd: () => void;
  hasFilters: boolean;
}

type SortKey = "date" | "amount" | "title";
type SortDir = "asc" | "desc";

export function ExpenseTable({
  expenses,
  loading,
  onEdit,
  onDelete,
  onAdd,
  hasFilters,
}: ExpenseTableProps) {
  const { toast } = useToast();
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sorted = [...expenses].sort((a, b) => {
    let cmp = 0;
    if (sortKey === "date") cmp = a.date.localeCompare(b.date);
    else if (sortKey === "amount") cmp = a.amount - b.amount;
    else if (sortKey === "title") cmp = a.title.localeCompare(b.title);
    return sortDir === "asc" ? cmp : -cmp;
  });

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this expense?")) return;
    setDeletingId(id);
    try {
      await onDelete(id);
      toast("Expense deleted", "success");
    } catch {
      toast("Failed to delete expense", "error");
    } finally {
      setDeletingId(null);
    }
  };

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ChevronUp className="w-3 h-3 text-zinc-700" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3 h-3 text-emerald-400" />
    ) : (
      <ChevronDown className="w-3 h-3 text-emerald-400" />
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">All Expenses</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            {loading ? "Loading..." : `${expenses.length} transaction${expenses.length !== 1 ? "s" : ""}`}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {(
                [
                  { key: "title", label: "Title" },
                  { key: null, label: "Category" },
                  { key: "amount", label: "Amount" },
                  { key: "date", label: "Date" },
                  { key: null, label: "Actions" },
                ] as const
              ).map(({ key, label }) => (
                <th
                  key={label}
                  className={`px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider ${
                    key ? "cursor-pointer hover:text-zinc-300 select-none" : ""
                  }`}
                  onClick={() => key && handleSort(key as SortKey)}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    {key && <SortIcon col={key as SortKey} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => <TableRowSkeleton key={i} />)
            ) : sorted.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState
                    type={hasFilters ? "no-results" : "no-expenses"}
                    onAdd={!hasFilters ? onAdd : undefined}
                  />
                </td>
              </tr>
            ) : (
              sorted.map((expense) => (
                <tr
                  key={expense.id}
                  className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group"
                >
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-medium text-white truncate max-w-[160px]">
                        {expense.title}
                      </p>
                      {expense.note && (
                        <p className="text-xs text-zinc-600 truncate max-w-[160px] mt-0.5">
                          {expense.note}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge category={expense.category} />
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-semibold text-white tabular-nums">
                      {formatCurrency(expense.amount)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-zinc-400 tabular-nums">
                      {formatDate(expense.date)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEdit(expense)}
                        id={`edit-${expense.id}`}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(expense.id)}
                        id={`delete-${expense.id}`}
                        disabled={deletingId === expense.id}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
