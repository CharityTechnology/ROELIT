import { format, subDays, subMinutes } from "date-fns";
import type { StaffMember } from "./types";

const iso = (d: Date) => format(d, "yyyy-MM-dd'T'HH:mm:ss");
const minutesAgo = (m: number) => iso(subMinutes(new Date(), m));
const yesterday = (hour: number) => {
  const d = subDays(new Date(), 1);
  d.setHours(hour, 15, 0, 0);
  return iso(d);
};
const daysAgo = (n: number) => iso(subDays(new Date(), n));

// name, status, role, last active (ISO or undefined), added date
type Row = [string, string, string, string | undefined, string];

const rows: Row[] = [
  ["Biobele Owen", "Active", "Super Admin", minutesAgo(0), "2026-01-12"],
  ["Ada Nwankwo", "Active", "Ops", minutesAgo(10), "2026-06-03"],
  ["Tolu Adebayo", "Active", "Ops", minutesAgo(25), "2026-06-03"],
  ["Ifeoma Chukwu", "Active", "Finance", minutesAgo(60), "2026-07-14"],
  ["Yusuf Danjuma", "Active", "Ops", minutesAgo(120), "2026-07-21"],
  ["Grace Eke", "Active", "Ops", yesterday(16), "2026-08-02"],
  ["Samuel Ojo", "Active", "Finance", yesterday(11), "2026-08-09"],
  ["Hauwa Musa", "Active", "Super Admin", daysAgo(2), "2026-01-12"],
  ["Kelechi Obi", "Active", "Ops", daysAgo(3), "2026-09-30"],
  ["Zainab Aliyu", "Invited", "Ops", undefined, "2026-11-25"],
  ["Daniel Peters", "Invited", "Finance", undefined, "2026-11-26"],
  ["Chioma Ude", "Deactivated", "Ops", "2026-10-04T10:00:00", "2026-06-03"],
];

export const staff: StaffMember[] = rows.map(([name, status, role, lastActiveAt, addedAt], i) => {
  const joined = status !== "Invited";
  const handlesSupport = role !== "Finance";

  return {
    id: `staff-${i + 1}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@roelit.com`,
    status,
    role,
    lastActiveAt,
    addedAt,
    addedBy: "Biobele Owen",
    signedInOn: joined ? "Chrome on Mac · Abuja" : undefined,
    newDeviceCheck: joined ? "Email code" : undefined,
    supportChatsResolved: joined ? (handlesSupport ? 182 - i * 11 : 0) : undefined,
    safetyCasesHandled: joined ? (role === "Ops" ? 14 - (i % 5) : 0) : undefined,
    refundsIssued: joined ? { count: 23 - i, amount: (23 - i) * 2670 } : undefined,
  };
});
