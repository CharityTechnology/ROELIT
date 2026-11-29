"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Conversation } from "../types";

export type SupportTab = "mine" | "unassigned" | "open" | "resolved";

export function ConversationList({
  items,
  activeId,
  tab,
  onTab,
  counts,
  query,
  onQuery,
  onSelect,
}: {
  items: Conversation[];
  activeId: string | null;
  tab: SupportTab;
  onTab: (t: SupportTab) => void;
  counts: Record<SupportTab, number>;
  query: string;
  onQuery: (q: string) => void;
  onSelect: (id: string) => void;
}) {
  const tabs: { key: SupportTab; label: string }[] = [
    { key: "mine", label: `Mine (${counts.mine})` },
    { key: "unassigned", label: `Unassigned (${counts.unassigned})` },
    { key: "open", label: `All open (${counts.open})` },
    { key: "resolved", label: "Resolved" },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between px-4 pt-4">
        <h2 className="text-sm font-semibold">Support</h2>
        <span className="text-muted-foreground text-[10px]">{counts.open} open</span>
      </div>

      <div className="flex gap-4 overflow-x-auto px-4 pt-3 text-[10px]">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onTab(t.key)}
            className={cn(
              "pb-2 whitespace-nowrap",
              tab === t.key ? "border-primary border-b-2 font-semibold" : "text-muted-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="px-4 pb-3">
        <div className="border-border focus-within:border-ring flex h-8 items-center gap-2 rounded-lg border px-3">
          <Search className="text-muted-foreground size-3.5" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search name, request or trip ID"
            className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
          />
        </div>
      </div>

      <ul className="min-h-0 flex-1 overflow-y-auto">
        {items.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onSelect(c.id)}
              className={cn(
                "flex w-full items-start gap-3 px-4 py-3 text-left",
                activeId === c.id ? "bg-muted" : "hover:bg-muted/60",
              )}
            >
              <span className="bg-success/10 text-chart-1 dark:text-success flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
                {c.initials}
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="flex items-center justify-between text-[11px] font-semibold">
                  {c.name}
                  <span className="text-muted-foreground text-[10px] font-normal">{c.time}</span>
                </span>
                <span className="text-muted-foreground block truncate text-[10px]">
                  {c.preview}
                </span>
                <span className="text-muted-foreground flex items-center justify-between text-[9px]">
                  <span className="truncate">
                    {c.ref} ·{" "}
                    {c.assigned === "Unassigned"
                      ? "Unassigned"
                      : `Assigned to ${c.assigned.split(" ")[0]}`}
                  </span>
                  {c.unread && <span className="bg-foreground size-1.5 shrink-0 rounded-full" />}
                </span>
              </span>
            </button>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-muted-foreground px-4 py-10 text-center text-xs">No conversations</li>
        )}
      </ul>
    </div>
  );
}
