"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function FilterSelect({
  label,
  options,
  value,
  onChange,
  emptyLabel,
}: {
  label: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  emptyLabel?: string;
}) {
  const allLabel = `All ${label.toLowerCase()}es`.replace("statuses", "statuses");
  const summary =
    value.length === 0
      ? (emptyLabel ?? "All")
      : value.length === 1
        ? value[0]
        : `${value.length} selected`;

  function toggle(o: string) {
    onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="border-border bg-card flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px]"
        >
          <span className="text-muted-foreground">{label}:</span>
          <span className="font-medium">{summary}</span>
          <ChevronDown className="size-3" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-44 space-y-1 rounded-xl p-2">
        <label className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px]">
          <Checkbox checked={value.length === 0} onCheckedChange={() => onChange([])} />
          {emptyLabel ??
            (allLabel.includes("statuses") ? "All statuses" : `All ${label.toLowerCase()}`)}
        </label>
        {options.map((o) => (
          <label
            key={o}
            className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px]"
          >
            <Checkbox checked={value.includes(o)} onCheckedChange={() => toggle(o)} />
            {o}
          </label>
        ))}
      </PopoverContent>
    </Popover>
  );
}
