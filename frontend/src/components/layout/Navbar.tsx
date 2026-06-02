"use client";

import { Plus, Bell, User } from "lucide-react";
import { MobileMenuButton } from "./Sidebar";

interface NavbarProps {
  onMobileMenuClick: () => void;
  onAddExpense: () => void;
}

export function Navbar({ onMobileMenuClick, onAddExpense }: NavbarProps) {
  const now = new Date();
  const dateStr = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 h-16 border-b border-white/5 bg-zinc-950/70 backdrop-blur-xl">
      {/* Left */}
      <div className="flex items-center gap-3">
        <MobileMenuButton onClick={onMobileMenuClick} />
        <div className="hidden sm:block">
          <p className="text-sm text-zinc-400">{greeting} 👋</p>
        </div>
      </div>

      {/* Center - date */}
      <div className="hidden md:flex items-center">
        <p className="text-xs text-zinc-500 font-medium">{dateStr}</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={onAddExpense}
          id="add-expense-btn"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium text-sm hover:opacity-90 active:scale-95 transition-all duration-150 shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span className="hidden sm:inline">Add Expense</span>
        </button>

        <button className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors relative">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </button>

        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
          <User className="w-4 h-4 text-white" />
        </div>
      </div>
    </header>
  );
}
