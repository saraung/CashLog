"use client";

import { useState, useEffect } from "react";
import { X, Loader2, ChevronDown } from "lucide-react";
import { Expense, ExpenseCreate, ExpenseUpdate, CATEGORIES } from "@/types";
import { getTodayString } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ExpenseCreate | ExpenseUpdate) => Promise<void>;
  initialData?: Expense | null;
  mode: "create" | "edit";
}

interface FormData {
  title: string;
  amount: string;
  category: string;
  date: string;
  note: string;
}

interface FormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export function ExpenseModal({
  isOpen,
  onClose,
  onSave,
  initialData,
  mode,
}: ExpenseModalProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({
    title: "",
    amount: "",
    category: "",
    date: getTodayString(),
    note: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        amount: String(initialData.amount),
        category: initialData.category,
        date: initialData.date,
        note: initialData.note || "",
      });
    } else {
      setForm({
        title: "",
        amount: "",
        category: "",
        date: getTodayString(),
        note: "",
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      newErrors.amount = "Enter a valid positive amount";
    if (!form.category) newErrors.category = "Select a category";
    if (!form.date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const payload: ExpenseCreate = {
        title: form.title.trim(),
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date,
        note: form.note.trim() || undefined,
      };
      await onSave(payload);
      toast(
        mode === "create" ? "Expense added successfully!" : "Expense updated!",
        "success"
      );
      onClose();
    } catch (err: any) {
      toast(err?.response?.data?.detail || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-base font-semibold text-white">
              {mode === "create" ? "Add Expense" : "Edit Expense"}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              {mode === "create"
                ? "Track your latest spending"
                : "Update expense details"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="expense-title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Lunch, Uber ride..."
              className={`w-full px-3 py-2.5 bg-white/5 border rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-all ${
                errors.title
                  ? "border-red-500/50 focus:border-red-500/70"
                  : "border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
              }`}
            />
            {errors.title && (
              <p className="text-xs text-red-400 mt-1">{errors.title}</p>
            )}
          </div>

          {/* Amount + Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                Amount (₹) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                id="expense-amount"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                className={`w-full px-3 py-2.5 bg-white/5 border rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-all ${
                  errors.amount
                    ? "border-red-500/50 focus:border-red-500/70"
                    : "border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
                }`}
              />
              {errors.amount && (
                <p className="text-xs text-red-400 mt-1">{errors.amount}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                Category <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <select
                  id="expense-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={`appearance-none w-full px-3 pr-8 py-2.5 bg-white/5 border rounded-xl text-sm text-white focus:outline-none transition-all cursor-pointer ${
                    errors.category
                      ? "border-red-500/50"
                      : "border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
                  }`}
                >
                  <option value="" className="bg-zinc-900 text-zinc-400">
                    Select...
                  </option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-zinc-900">
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
              </div>
              {errors.category && (
                <p className="text-xs text-red-400 mt-1">{errors.category}</p>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Date <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              id="expense-date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={`w-full px-3 py-2.5 bg-white/5 border rounded-xl text-sm text-zinc-300 focus:outline-none transition-all [color-scheme:dark] ${
                errors.date
                  ? "border-red-500/50"
                  : "border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20"
              }`}
            />
            {errors.date && (
              <p className="text-xs text-red-400 mt-1">{errors.date}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Notes{" "}
              <span className="text-zinc-600 font-normal">(optional)</span>
            </label>
            <textarea
              id="expense-note"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Add a note..."
              rows={2}
              className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="save-expense-btn"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium text-sm hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : mode === "create" ? (
                "Add Expense"
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
