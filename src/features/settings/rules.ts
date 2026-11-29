import type { PlatformRules, RuleField, RuleSection } from "./types";

export const ruleSections: RuleSection[] = [
  {
    id: "commission",
    title: "Commission",
    description:
      "What Roelit keeps from each completed trip. Changes apply to trips that start after you save.",
    fields: [
      {
        id: "commission-trips",
        label: "Commission on trips",
        kind: "percent",
        hint: "Taken from the fare before the driver is paid",
      },
      {
        id: "commission-community",
        label: "Community trips",
        kind: "percent",
        hint: "Lower rate for rides inside a verified community",
      },
    ],
  },
  {
    id: "cash-trips",
    title: "Cash trips",
    description:
      "Drivers keep cash fares and owe Roelit the commission. These limits stop that balance from growing too large.",
    fields: [
      { id: "owed-limit", label: "Owed balance limit", kind: "money" },
      { id: "pause-days", label: "Days before cash trips pause", kind: "days" },
    ],
    switches: [
      {
        id: "pause-automatically",
        label: "Pause cash trips automatically",
        description:
          "When a driver passes both limits, they can only take card and wallet trips until they settle.",
      },
      {
        id: "take-from-earnings",
        label: "Take commission from card and wallet earnings",
        description: "Recover what a driver owes from their next earnings before paying them.",
      },
    ],
  },
  {
    id: "driver-payments",
    title: "Driver payments",
    description: "How and when drivers get their money.",
    fields: [
      {
        id: "cashout-fee",
        label: "Cashout fee",
        kind: "money",
        hint: "Charged on each withdrawal or automatic payment",
      },
      { id: "minimum-withdrawal", label: "Minimum withdrawal", kind: "money" },
      { id: "payment-times", label: "Automatic payment times", kind: "text" },
      { id: "retry-failed", label: "Retry failed payments", kind: "text" },
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    description:
      "Where refunded money goes. Refunds are issued from Support by whoever is handling the chat.",
    fields: [{ id: "card-refunds", label: "Card refunds", kind: "text", wide: true }],
    switches: [
      {
        id: "refund-as-credit",
        label: "Refund cash and wallet trips as ride credit",
        description: "The money goes into the rider’s Roelit wallet straight away.",
      },
    ],
  },
  {
    id: "service-areas",
    title: "Service areas",
    description: "Cities where riders can book and drivers can go online.",
    fields: [
      { id: "active-cities", label: "Active cities", kind: "text" },
      { id: "launching-soon", label: "Launching soon", kind: "text" },
    ],
  },
];

export function validateField(field: RuleField, value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Required";
  if (field.kind === "percent" && Number(v) > 100) return "Enter 0 to 100";
  if (field.kind === "days" && (Number(v) < 1 || Number(v) > 365)) return "Enter 1 to 365";
  return undefined;
}

export const defaultRules: PlatformRules = {
  values: {
    "commission-trips": "16",
    "commission-community": "12",
    "owed-limit": "10000",
    "pause-days": "7",
    "cashout-fee": "100",
    "minimum-withdrawal": "1000",
    "payment-times": "Daily at 9:00 AM · Weekly on Mondays",
    "retry-failed": "Once, after 24 hours",
    "card-refunds": "Back to the card · 3–5 working days",
    "active-cities": "Abuja, Lagos, Port Harcourt",
    "launching-soon": "Kaduna",
  },
  switches: {
    "pause-automatically": true,
    "take-from-earnings": true,
    "refund-as-credit": true,
  },
  savedAt: "2026-11-20T16:12:00",
  savedBy: "Biobele Owen",
};
