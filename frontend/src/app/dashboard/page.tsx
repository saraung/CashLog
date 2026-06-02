"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RecentExpenses } from "@/components/dashboard/RecentExpenses";
import { MonthlyBarChart } from "@/components/charts/MonthlyBarChart";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import { ExpenseTable } from "@/components/expenses/ExpenseTable";
import { FilterBar } from "@/components/expenses/FilterBar";
import { ExpenseModal } from "@/components/expenses/ExpenseModal";
import { useExpenses } from "@/hooks/useExpenses";
import { Expense, ExpenseCreate, ExpenseUpdate } from "@/types";

export default function DashboardPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const {
    expenses,
    loading,
    filters,
    setFilters,
    createExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();

  const openAddModal = () => {
    setEditingExpense(null);
    setModalOpen(true);
  };

  const openEditModal = (expense: Expense) => {
    setEditingExpense(expense);
    setModalOpen(true);
  };

  const handleSave = async (data: ExpenseCreate | ExpenseUpdate) => {
    if (editingExpense) {
      await updateExpense(editingExpense.id, data as ExpenseUpdate);
    } else {
      await createExpense(data as ExpenseCreate);
    }
  };

  const hasFilters = !!(
    filters.title ||
    filters.category ||
    filters.from_date ||
    filters.to_date
  );

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar
          onMobileMenuClick={() => setMobileSidebarOpen(true)}
          onAddExpense={openAddModal}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 pb-8">
          {/* Page header */}
          <div className="fade-in">
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-zinc-500 mt-1">
              Track and manage your expenses
            </p>
          </div>

          {/* Stats */}
          <div className="fade-in" style={{ animationDelay: "60ms" }}>
            <StatsCards expenses={expenses} loading={loading} />
          </div>

          {/* Charts + Recent Activity */}
          <div
            id="analytics"
            className="grid grid-cols-1 lg:grid-cols-7 gap-4 fade-in"
            style={{ animationDelay: "120ms" }}
          >
            <div className="lg:col-span-3">
              <MonthlyBarChart expenses={expenses} loading={loading} />
            </div>
            <div className="lg:col-span-2">
              <CategoryPieChart expenses={expenses} loading={loading} />
            </div>
            <div className="lg:col-span-2">
              <RecentExpenses expenses={expenses} loading={loading} />
            </div>
          </div>

          {/* Expenses section */}
          <div
            id="expenses"
            className="space-y-4 fade-in"
            style={{ animationDelay: "180ms" }}
          >
            <FilterBar filters={filters} onFiltersChange={setFilters} />
            <ExpenseTable
              expenses={expenses}
              loading={loading}
              onEdit={openEditModal}
              onDelete={deleteExpense}
              onAdd={openAddModal}
              hasFilters={hasFilters}
            />
          </div>
        </main>
      </div>

      <ExpenseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingExpense}
        mode={editingExpense ? "edit" : "create"}
      />
    </div>
  );
}
