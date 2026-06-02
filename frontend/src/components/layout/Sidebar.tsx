"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  Settings,
  TrendingUp,
  X,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard#expenses", label: "Expenses", icon: Receipt },
  { href: "/dashboard#analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard#settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
        <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
      </div>
      <span className="text-lg font-bold tracking-tight">
        <span className="text-white">Cash</span>
        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Log
        </span>
      </span>
    </div>
  );
}

function NavItem({
  href,
  label,
  Icon,
  active,
  onClick,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
        active
          ? "bg-white/10 text-white shadow-inner"
          : "text-zinc-400 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon
        className={cn("w-4 h-4", active ? "text-emerald-400" : "text-zinc-500")}
        strokeWidth={active ? 2.5 : 2}
      />
      {label}
      {active && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
      )}
    </Link>
  );
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4">
      {/* Logo */}
      <div className="flex items-center justify-between mb-8 px-1">
        <Logo />
        <button
          onClick={onMobileClose}
          className="lg:hidden text-zinc-400 hover:text-white p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        <p className="text-xs font-semibold text-zinc-600 uppercase tracking-widest px-3 mb-2">
          Menu
        </p>
        {navItems.map(({ href, label, icon: Icon }) => (
          <NavItem
            key={href}
            href={href}
            label={label}
            Icon={Icon}
            active={pathname === href || (href === "/dashboard" && pathname === "/")}
            onClick={onMobileClose}
          />
        ))}
      </nav>

      {/* Bottom section */}
      <div className="mt-4 p-3 rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20">
        <p className="text-xs font-semibold text-emerald-400">CashLog v1.0</p>
        <p className="text-xs text-zinc-500 mt-0.5">Personal Finance Tracker</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 shrink-0 h-screen sticky top-0 border-r border-white/5 bg-zinc-950/80 backdrop-blur-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <aside className="relative w-64 h-full bg-zinc-900 border-r border-white/10 shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
      aria-label="Open menu"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}
