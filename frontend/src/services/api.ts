import axios from "axios";
import { Expense, ExpenseCreate, ExpenseUpdate, FilterParams, MonthlySummary } from "@/types";

const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const expenseService = {
  async getExpenses(filters?: FilterParams): Promise<Expense[]> {
    const params: Record<string, string> = {};
    if (filters?.title) params.title = filters.title;
    if (filters?.category) params.category = filters.category;
    if (filters?.from_date) params.from_date = filters.from_date;
    if (filters?.to_date) params.to_date = filters.to_date;

    const { data } = await api.get<Expense[]>("/expenses", { params });
    return data;
  },

  async getExpense(id: number): Promise<Expense> {
    const { data } = await api.get<Expense>(`/expenses/${id}`);
    return data;
  },

  async createExpense(expense: ExpenseCreate): Promise<Expense> {
    const { data } = await api.post<Expense>("/expenses", expense);
    return data;
  },

  async updateExpense(id: number, expense: ExpenseUpdate): Promise<Expense> {
    const { data } = await api.put<Expense>(`/expenses/${id}`, expense);
    return data;
  },

  async deleteExpense(id: number): Promise<void> {
    await api.delete(`/expenses/${id}`);
  },

  async getMonthlySummary(): Promise<MonthlySummary> {
    const { data } = await api.get<MonthlySummary>("/expenses/summary/monthly");
    return data;
  },
};

export default api;
