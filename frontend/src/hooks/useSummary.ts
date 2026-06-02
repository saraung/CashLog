"use client";

import { useState, useEffect } from "react";
import { MonthlySummary } from "@/types";
import { expenseService } from "@/services/api";

export function useSummary() {
  const [summary, setSummary] = useState<MonthlySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getMonthlySummary();
      setSummary(data);
    } catch {
      setError("Failed to load summary.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return { summary, loading, error, refetch: fetchSummary };
}
