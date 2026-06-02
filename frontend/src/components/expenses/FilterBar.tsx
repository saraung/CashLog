"use client";

import { useState, useEffect } from "react";
import { Search, Filter, X, ChevronDown } from "lucide-react";
import { CATEGORIES, FilterParams } from "@/types";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  filters: FilterParams;
  onFiltersChange: (filters: FilterParams) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [localSearch, setLocalSearch] = useState(filters.title || "");
  const hasActiveFilters = filters.category || filters.from_date || filters.to_date || filters.title;

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({ ...filters, title: localSearch || undefined });
    }, 400);
    return () => clearTimeout(timer);
  }, [localSearch]);

  const clearFilters = () => {
    setLocalSearch("");
    onFiltersChange({});
  };

  return (
    <div className="glass-card p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <select
            value={filters.category || ""}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                category: e.target.value || undefined,
              })
            }
            className="appearance-none pl-3 pr-8 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all cursor-pointer min-w-[140px]"
          >
            <option value="" className="bg-zinc-900">
              All Categories
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-zinc-900">
                {cat}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
        </div>

        {/* Date from */}
        <input
          type="date"
          value={filters.from_date || ""}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              from_date: e.target.value || undefined,
            })
          }
          className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all [color-scheme:dark]"
        />

        {/* Date to */}
        <input
          type="date"
          value={filters.to_date || ""}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              to_date: e.target.value || undefined,
            })
          }
          className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all [color-scheme:dark]"
        />

        {/* Clear */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm text-zinc-400 hover:text-white hover:bg-white/5 border border-white/10 transition-all"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
          <Filter className="w-3.5 h-3.5 text-emerald-400" />
          <p className="text-xs text-zinc-500">
            Filters active
            {filters.category && (
              <span className="ml-1 text-emerald-400">• {filters.category}</span>
            )}
            {filters.from_date && (
              <span className="ml-1 text-emerald-400">• From {filters.from_date}</span>
            )}
            {filters.to_date && (
              <span className="ml-1 text-emerald-400">• To {filters.to_date}</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
