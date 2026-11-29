export type Direction = "credit" | "debit" | "none";

export type SummaryStat = {
  label: string;
  value: string;
  accent?: string;
  accentTone?: "good" | "bad";
  note?: string;
};

export type Transaction = {
  id: string;
  name: string;
  reference?: string;
  status: string;
  type: string;
  method: string;
  amount: number;
  direction: Direction;
  time: string;
};

export type PayoutHistoryEntry = {
  id: string;
  text: string;
  time: string;
  tone?: "danger";
};

export type DriverPayment = {
  id: string;
  driverId: string;
  driverName: string;
  status: string;
  mode: string;
  schedule?: string;
  bank: string;
  accountLast4: string;
  accountName: string;
  bankUpdatedAt: string;
  amount: number;
  fee: number;
  sentAt: string;
  failureReason?: string;
  reminded?: boolean;
  history: PayoutHistoryEntry[];
};

export type BalanceActivity = { id: string; text: string; time: string };

export type DriverBalance = {
  driverId: string;
  name: string;
  city: string;
  cashPaused: boolean;
  owingSince: string;
  owingDays: number;
  amountOwed: number;
  fromEarnings: number;
  paidInApp: number;
  cashTrips: number;
  firstTripAt: string;
  note?: string;
  lastReminder?: { time: string; channel: string };
  activity: BalanceActivity[];
};

export type Refund = {
  id: string;
  requestId: string;
  riderName: string;
  status: string;
  method: string;
  methodDetail?: string;
  amount: number;
  issuedBy: string;
  issuedByDetail: string;
  processedAt: string;
  kind: string;
  destination: string;
  arrivalNote?: string;
  note?: string;
  reason: string;
  route: string;
  driverName: string;
  vehiclePlate: string;
  chargedAmount: number;
  chargedWith: string;
};
