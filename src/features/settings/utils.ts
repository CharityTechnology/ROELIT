import { differenceInCalendarDays, differenceInMinutes, format, isToday, parseISO } from "date-fns";
import type { StatusTone } from "@/components/shared-components/status-badge";

const tones: Record<string, StatusTone | "neutral"> = {
  active: "success",
  invited: "warning",
  deactivated: "neutral",
};

export function toneFor(status: string) {
  return tones[status.toLowerCase()] ?? "info";
}

export function isDeactivated(status: string) {
  return status.toLowerCase() === "deactivated";
}

export function formatDay(iso: string) {
  return format(parseISO(iso), "d MMM yyyy");
}

export function formatSaved(iso: string) {
  return format(parseISO(iso), "d MMM yyyy, h:mm a");
}

export function formatStamp(iso?: string) {
  if (!iso) return "—";
  const date = parseISO(iso);
  return isToday(date) ? `Today, ${format(date, "h:mm a")}` : format(date, "d MMM, h:mm a");
}

export function formatRelative(iso?: string) {
  if (!iso) return "—";
  const date = parseISO(iso);
  const minutes = differenceInMinutes(new Date(), date);
  if (minutes < 2) return "Now";
  if (minutes < 60) return `${minutes} min ago`;
  const days = differenceInCalendarDays(new Date(), date);
  if (days === 0) {
    const hours = Math.floor(minutes / 60);
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return format(date, "d MMM yyyy");
}

export function formatMoney(amount: number) {
  return `₦${amount.toLocaleString("en-US")}`;
}

export function nowIso() {
  return format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
}

export function uniq(values: string[]) {
  return [...new Set(values)].sort();
}

export function plural(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
