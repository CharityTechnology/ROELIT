"use client";

import * as React from "react";
import { Download, X } from "lucide-react";
import { format, startOfMonth, subDays } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const presets = ["Today", "Last 7 days", "Last 30 days", "This month", "Custom"] as const;
type Preset = (typeof presets)[number];

const formats = ["PDF", "CSV", "Excel"];
const includeOptions = ["Rider and driver details", "Fare breakdown", "Trip timeline"];

export type ExportValues = {
  preset: Preset;
  from?: Date;
  to?: Date;
  format: string;
  include: string[];
};

function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: Date;
  onChange: (d?: Date) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-semibold">{label}</p>
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="bg-muted flex h-10 w-full items-center rounded-lg px-3 text-left text-[11px]"
          >
            {value ? format(value, "d MMM yyyy") : "Select date"}
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto rounded-xl p-0">
          <Calendar mode="single" selected={value} onSelect={onChange} defaultMonth={value} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function ExportTripsDialog({
  tripCount,
  onExport,
}: {
  tripCount: number;
  onExport?: (values: ExportValues) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [preset, setPreset] = React.useState<Preset>("Last 7 days");
  const [from, setFrom] = React.useState<Date>();
  const [to, setTo] = React.useState<Date>();
  const [fileFormat, setFileFormat] = React.useState("PDF");
  const [include, setInclude] = React.useState<string[]>([
    "Rider and driver details",
    "Fare breakdown",
  ]);

  function choose(p: Preset) {
    setPreset(p);
    const today = new Date();
    if (p === "Today") {
      setFrom(today);
      setTo(today);
    } else if (p === "Last 7 days") {
      setFrom(subDays(today, 6));
      setTo(today);
    } else if (p === "Last 30 days") {
      setFrom(subDays(today, 29));
      setTo(today);
    } else if (p === "This month") {
      setFrom(startOfMonth(today));
      setTo(today);
    }
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next && !from) choose("Last 7 days");
  }

  function toggle(o: string) {
    setInclude((i) => (i.includes(o) ? i.filter((x) => x !== o) : [...i, o]));
  }

  function submit() {
    onExport?.({ preset, from, to, format: fileFormat, include });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          <Download className="size-3.5" />
          Export
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="top-auto bottom-0 max-w-none translate-y-0 gap-5 rounded-t-3xl rounded-b-none p-6 sm:top-1/2 sm:bottom-auto sm:max-w-md sm:-translate-y-1/2 sm:rounded-3xl"
      >
        <DialogHeader className="space-y-1.5 text-left">
          <div className="flex items-start justify-between">
            <DialogTitle className="text-sm font-semibold">Export trips</DialogTitle>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="border-border flex size-7 items-center justify-center rounded-full border"
              >
                <X className="size-3.5" />
              </button>
            </DialogClose>
          </div>
          <DialogDescription className="text-[11px]">
            Download the trips that match your current search and filters.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <p className="text-[11px] font-semibold">Date range</p>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => choose(p)}
                className={cn(
                  "rounded-full px-3 py-1 text-[10px] font-medium",
                  preset === p ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <DateField
            label="From"
            value={from}
            onChange={(d) => {
              setFrom(d);
              setPreset("Custom");
            }}
          />
          <DateField
            label="To"
            value={to}
            onChange={(d) => {
              setTo(d);
              setPreset("Custom");
            }}
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold">Format</p>
          <Select value={fileFormat} onValueChange={setFileFormat}>
            <SelectTrigger className="bg-muted h-10 w-full rounded-lg border-transparent text-[11px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {formats.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-semibold">Include</p>
          {includeOptions.map((o) => (
            <label key={o} className="flex cursor-pointer items-center gap-2 text-[11px]">
              <Checkbox checked={include.includes(o)} onCheckedChange={() => toggle(o)} />
              {o}
            </label>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="h-10 rounded-full text-xs"
          >
            Cancel
          </Button>
          <Button type="button" onClick={submit} className="h-10 rounded-full text-xs">
            Export {tripCount.toLocaleString()} trips
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
