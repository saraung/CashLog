import { Receipt, Search, Plus } from "lucide-react";

interface EmptyStateProps {
  type: "no-expenses" | "no-results";
  onAdd?: () => void;
}

export function EmptyState({ type, onAdd }: EmptyStateProps) {
  if (type === "no-results") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <Search className="w-7 h-7 text-zinc-500" />
        </div>
        <div className="text-center">
          <p className="text-white font-medium text-lg">No results found</p>
          <p className="text-zinc-500 text-sm mt-1">
            Try adjusting your filters or search query
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 flex items-center justify-center">
          <Receipt className="w-9 h-9 text-emerald-400" />
        </div>
        <div className="absolute -inset-2 rounded-3xl bg-emerald-500/5 blur-xl" />
      </div>
      <div className="text-center max-w-xs">
        <p className="text-white font-semibold text-xl">No expenses yet</p>
        <p className="text-zinc-500 text-sm mt-2">
          Start tracking your spending by adding your first expense.
        </p>
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium text-sm hover:opacity-90 transition-opacity mt-2"
        >
          <Plus className="w-4 h-4" />
          Add First Expense
        </button>
      )}
    </div>
  );
}
