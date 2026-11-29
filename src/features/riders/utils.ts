import { differenceInCalendarDays, format, parseISO } from "date-fns";
import type { StatusTone } from "@/components/shared-components/status-badge";
import type { Rider, RiderStatus, RiderTripStatus } from "./types";

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export const riderTone: Record<RiderStatus, StatusTone> = {
  Active: "success",
  Suspended: "danger",
};

export const tripTone: Record<RiderTripStatus, StatusTone> = {
  Completed: "success",
  Cancelled: "danger",
};

export function cityOf(r: Rider) {
  return r.location.split(",").pop()?.trim() ?? r.location;
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-US")}`;
}

export function formatJoined(iso: string) {
  return format(parseISO(iso), "d MMM yyyy");
}

export const joinedWindows: Record<string, number> = {
  "Last 7 days": 7,
  "Last 30 days": 30,
  "Last 12 months": 365,
};

export function daysSince(iso: string) {
  return differenceInCalendarDays(new Date(), parseISO(iso));
}
