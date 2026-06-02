"use client";

import { useState, useEffect, useCallback } from "react";
import { Expense, ExpenseCreate, ExpenseUpdate, FilterParams } from "@/types";
import { expenseService } from "@/services/api";

export function useExpenses(initialFilters?: FilterParams) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterParams>(initialFilters || {});

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getExpenses(filters);
      setExpenses(data);
    } catch {
      setError("Failed to fetch expenses. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const createExpense = async (expense: ExpenseCreate) => {
    const newExpense = await expenseService.createExpense(expense);
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  };

  const updateExpense = async (id: number, expense: ExpenseUpdate) => {
    const updated = await expenseService.updateExpense(id, expense);
    setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
    return updated;
  };

  const deleteExpense = async (id: number) => {
    await expenseService.deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return {
    expenses,
    loading,
    error,
    filters,
    setFilters,
    refetch: fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  };
}
