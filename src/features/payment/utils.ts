import { format, isToday, parseISO } from "date-fns";
import type { StatusTone } from "@/components/shared-components/status-badge";
import type { Direction, DriverBalance } from "./types";

const tones: Record<string, StatusTone> = {
  completed: "success",
  paid: "success",
  processing: "info",
  pending: "warning",
  "on hold": "warning",
  failed: "danger",
  cancelled: "danger",
};

export function toneFor(status: string): StatusTone {
  return tones[status.toLowerCase()] ?? "info";
}

export function isFailed(status: string) {
  return status.toLowerCase() === "failed";
}

export function formatMoney(amount: number, direction: Direction = "none") {
  const base = `₦${Math.abs(amount).toLocaleString("en-US")}`;
  if (direction === "debit") return `−${base}`;
  if (direction === "credit") return `+${base}`;
  return base;
}

export function formatClock(iso: string) {
  return format(parseISO(iso), "h:mm a");
}

export function formatDay(iso: string) {
  return format(parseISO(iso), "d MMM yyyy");
}

export function formatShortDay(iso: string) {
  return format(parseISO(iso), "d MMM");
}

export function formatStamp(iso: string) {
  const date = parseISO(iso);
  return isToday(date) ? `Today, ${format(date, "h:mm a")}` : format(date, "d MMM, h:mm a");
}

export function nowIso() {
  return format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
}

export function uniq(values: string[]) {
  return [...new Set(values)].sort();
}

export function firstName(name: string) {
  return name.split(" ")[0];
}

export function plural(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

export function recoveredOf(b: DriverBalance) {
  return b.fromEarnings + b.paidInApp;
}
