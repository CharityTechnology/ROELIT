"use client";

import * as React from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { format, startOfMonth, subDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const presets = [
  "Today",
  "Yesterday",
  "Last 7 days",
  "Last 30 days",
  "This month",
  "Custom range",
] as const;

type Preset = (typeof presets)[number];

function rangeFor(preset: Preset): DateRange | undefined {
  const today = new Date();
  switch (preset) {
    case "Today":
      return { from: today, to: today };
    case "Yesterday":
      return { from: subDays(today, 1), to: subDays(today, 1) };
    case "Last 7 days":
      return { from: subDays(today, 6), to: today };
    case "Last 30 days":
      return { from: subDays(today, 29), to: today };
    case "This month":
      return { from: startOfMonth(today), to: today };
    default:
      return undefined;
  }
}

function label(preset: Preset, range?: DateRange) {
  if (preset === "Today") {
    return range?.from ? `Today, ${format(range.from, "d MMM")}` : "Today";
  }
  if (preset === "Custom range" && range?.from && range?.to) {
    return `${format(range.from, "d MMM")} - ${format(range.to, "d MMM yyyy")}`;
  }
  return preset;
}

export function DateRangePicker({
  onApply,
}: {
  onApply?: (range: DateRange | undefined, preset: Preset) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [applied, setApplied] = React.useState<Preset>("Today");
  const [appliedRange, setAppliedRange] = React.useState<DateRange | undefined>(undefined);
  const [preset, setPreset] = React.useState<Preset>("Today");
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);

  React.useEffect(() => {
    const initial = rangeFor("Today");
    setRange(initial);
    setAppliedRange(initial);
  }, []);

  function choose(p: Preset) {
    setPreset(p);
    if (p !== "Custom range") setRange(rangeFor(p));
  }

  function apply() {
    setApplied(preset);
    setAppliedRange(range);
    onApply?.(range, preset);
    setOpen(false);
  }

  function cancel() {
    setPreset(applied);
    setRange(appliedRange);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="bg-card flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-medium"
        >
          <CalendarDays className="size-4" />
          {label(applied, appliedRange)}
          <ChevronDown className="size-4" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[calc(100vw-2rem)] rounded-2xl p-0 sm:w-auto"
      >
        <div className="flex flex-col sm:flex-row">
          <div className="flex flex-wrap gap-2 p-4 sm:w-40 sm:flex-col sm:gap-1 sm:p-3">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => choose(p)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-left text-xs sm:rounded-lg sm:border-transparent",
                  preset === p ? "bg-muted font-semibold" : "border-border sm:hover:bg-muted",
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="flex flex-col">
            <Calendar
              mode="range"
              selected={range}
              onSelect={(r) => {
                setRange(r);
                setPreset("Custom range");
              }}
              defaultMonth={range?.from}
            />
            <div className="grid grid-cols-2 gap-3 px-4 pb-4">
              <Button
                type="button"
                variant="outline"
                onClick={cancel}
                className="h-9 rounded-full text-xs"
              >
                Cancel
              </Button>
              <Button type="button" onClick={apply} className="h-9 rounded-full text-xs">
                Apply
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
