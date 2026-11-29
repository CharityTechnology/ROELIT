import { differenceInCalendarDays, format, parseISO } from "date-fns";
import type { StatusTone } from "@/components/shared-components/status-badge";

const tones: Record<string, StatusTone> = {
  pending: "warning",
  verified: "success",
  unsuccessful: "danger",
  suspended: "danger",
};

export function toneFor(status: string): StatusTone {
  return tones[status.toLowerCase()] ?? "info";
}

export function isPending(status: string) {
  return status.toLowerCase() === "pending";
}

export function isVerified(status: string) {
  return status.toLowerCase() === "verified";
}

export function formatDay(iso: string) {
  return format(parseISO(iso), "d MMM yyyy");
}

export function timeAgo(iso: string) {
  const days = differenceInCalendarDays(new Date(), parseISO(iso));
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 35) {
    const weeks = Math.floor(days / 7);
    return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
  }
  const months = Math.floor(days / 30);
  return `${months} ${months === 1 ? "month" : "months"} ago`;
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
