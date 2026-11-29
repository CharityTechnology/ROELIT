"use client";

import { Search } from "lucide-react";
import { FilterSelect } from "@/components/shared-components/filter-select";
import { cn } from "@/lib/utils";

export type TabItem<K extends string = string> = { key: K; label: string; count?: number };

export function TabBar<K extends string>({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: TabItem<K>[];
  value: K;
  onChange: (key: K) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-border flex gap-5 overflow-x-auto border-b px-5 pt-4 text-[11px]",
        className,
      )}
    >
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          onClick={() => onChange(t.key)}
          className={cn(
            "pb-3 whitespace-nowrap",
            value === t.key ? "border-primary border-b-2 font-semibold" : "text-muted-foreground",
          )}
        >
          {t.label}
          {t.count !== undefined && ` (${t.count.toLocaleString("en-US")})`}
        </button>
      ))}
    </div>
  );
}

export type ToolbarFilter = {
  label: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  emptyLabel?: string;
};

export function FilterBar({
  query,
  onQueryChange,
  placeholder,
  filters,
}: {
  query: string;
  onQueryChange: (q: string) => void;
  placeholder: string;
  filters: ToolbarFilter[];
}) {
  return (
    <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="border-border bg-card focus-within:border-ring flex h-8 items-center gap-2 rounded-lg border px-3 lg:w-80">
        <Search className="text-muted-foreground size-3.5" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder}
          className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <FilterSelect key={f.label} {...f} />
        ))}
      </div>
    </div>
  );
}
