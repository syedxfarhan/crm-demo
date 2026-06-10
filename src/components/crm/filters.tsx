"use client";

import { Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchFilterBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filters?: { label: string; value: string; options: string[]; onChange: (value: string) => void }[];
  view?: string;
  onViewChange?: (view: string) => void;
  views?: string[];
};

export function SearchFilterBar({
  search,
  onSearchChange,
  filters = [],
  view,
  onViewChange,
  views = [],
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-[22px] border border-[#E2E8F0] bg-white/90 p-3 shadow-sm lg:flex-row lg:items-center">
      <label className="flex min-h-11 flex-1 items-center gap-3 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4">
        <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search"
          className="w-full border-0 bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
        />
      </label>
      <div className="grid gap-2 sm:grid-cols-2 lg:flex">
        {filters.map((filter) => (
          <label key={filter.label} className="relative">
            <span className="sr-only">{filter.label}</span>
            <select
              value={filter.value}
              onChange={(event) => filter.onChange(event.target.value)}
              className="h-11 w-full rounded-full border border-[#E2E8F0] bg-white px-4 pr-9 text-sm font-semibold text-[#0F172A] outline-none lg:w-[176px]"
            >
              {filter.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {views.length && view && onViewChange ? (
        <div className="flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1">
          {views.map((item) => (
            <button
              key={item}
              onClick={() => onViewChange(item)}
              className={cn(
                "h-9 rounded-full px-4 text-xs font-bold transition",
                view === item ? "bg-[#0F172A] text-white shadow-sm" : "text-[#64748B] hover:text-[#0F172A]",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      ) : (
        <Button variant="secondary" size="icon" aria-label="Open filters">
          <Filter className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
