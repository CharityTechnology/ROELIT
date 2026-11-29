"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type TripFilter = "all" | "pickup" | "ontrip" | "attention";

export type TripSearchItem = {
  id: string;
  status: string;
  tone: StatusTone;
  route: string;
  person: string;
};

type TripToolbarProps = {
  filter: TripFilter;
  onFilterChange: (f: TripFilter) => void;
  attentionCount: number;
  items: TripSearchItem[];
  query?: string;
  onQueryChange?: (q: string) => void;
};

export function TripToolbar({
  filter,
  onFilterChange,
  attentionCount,
  items,
  query: queryProp,
  onQueryChange,
}: TripToolbarProps) {
  const [internalQuery, setInternalQuery] = React.useState("");
  const [showResults, setShowResults] = React.useState(false);

  const query = queryProp ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const chips: { key: TripFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pickup", label: "To pickup" },
    { key: "ontrip", label: "On trip" },
    { key: "attention", label: "Needs attention" },
  ];

  const results = query.trim()
    ? items.filter((t) =>
        `${t.id} ${t.route} ${t.person}`.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => onFilterChange(c.key)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium",
              filter === c.key ? "bg-primary text-primary-foreground" : "bg-card text-foreground",
            )}
          >
            {c.label}
            {c.key === "attention" && (
              <span className="bg-destructive flex size-4 items-center justify-center rounded-full text-[10px] text-white">
                {attentionCount}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="relative w-full lg:w-80">
        <div className="border-border bg-card focus-within:border-ring flex h-9 items-center gap-2 rounded-lg border px-3">
          <Search className="text-muted-foreground size-3.5" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            placeholder="Search active trips by trip ID, rider or driver"
            className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
          />
        </div>

        {showResults && query.trim() && (
          <div className="bg-popover border-border absolute top-11 right-0 left-0 z-20 overflow-hidden rounded-xl border shadow-lg">
            <p className="text-muted-foreground px-3 py-2 text-[10px]">
              {results.length} live trips match
            </p>
            {results.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setQuery(t.id);
                  setShowResults(false);
                }}
                className="hover:bg-muted block w-full space-y-1 px-3 py-2 text-left"
              >
                <span className="flex items-center gap-2 text-[11px] font-semibold">
                  {t.id}
                  <StatusBadge tone={t.tone}>{t.status}</StatusBadge>
                </span>
                <span className="text-muted-foreground block text-[10px]">
                  {t.route} · {t.person}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
