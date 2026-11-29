"use client";

import { Search } from "lucide-react";
import { FilterSelect } from "@/components/shared-components/filter-select";
import { cn } from "@/lib/utils";

export const verificationTabs = ["All", "New", "In review", "Info requested", "Rejected"] as const;
export type VerificationTab = (typeof verificationTabs)[number];

export type ToolbarFilter = {
  label: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
};

export function VerificationToolbar({
  tab,
  onTabChange,
  counts,
  query,
  onQueryChange,
  filters,
}: {
  tab: VerificationTab;
  onTabChange: (t: VerificationTab) => void;
  counts: Record<VerificationTab, number>;
  query: string;
  onQueryChange: (q: string) => void;
  filters: ToolbarFilter[];
}) {
  return (
    <div>
      <div className="border-border flex gap-5 overflow-x-auto border-b px-5 pt-4 text-[11px]">
        {verificationTabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onTabChange(t)}
            className={cn(
              "pb-3 whitespace-nowrap",
              tab === t ? "border-primary border-b-2 font-semibold" : "text-muted-foreground",
            )}
          >
            {t} ({counts[t]})
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="border-border bg-card focus-within:border-ring flex h-8 items-center gap-2 rounded-lg border px-3 lg:w-72">
          <Search className="text-muted-foreground size-3.5" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name, phone or driver ID"
            className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <FilterSelect key={f.label} {...f} />
          ))}
        </div>
      </div>
    </div>
  );
}
