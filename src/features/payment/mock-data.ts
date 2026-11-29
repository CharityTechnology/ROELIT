import type {
  Direction,
  DriverBalance,
  DriverPayment,
  PayoutHistoryEntry,
  Refund,
  SummaryStat,
  Transaction,
} from "./types";
import { formatMoney } from "./utils";

const DAY = "2026-11-29";
const at = (hhmm: string) => `${DAY}T${hhmm}:00`;

function shift(hhmm: string, minutes: number) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export const paymentsSummary: SummaryStat[] = [
  {
    label: "Paid to drivers today",
    value: "₦18.4m",
    accent: "+6.2%",
    accentTone: "good",
    note: "vs yesterday",
  },
  { label: "Processing", value: "₦2.1m", accent: "143", note: "payouts" },
  {
    label: "Failed driver payments",
    value: "12",
    accent: "₦640,200",
    accentTone: "bad",
    note: "to retry",
  },
  { label: "Commission owed", value: "₦4.7m", accent: "68", note: "drivers" },
];

type TransactionRow = [string, string, string, string, number, Direction, string, string];

const transactionRows: TransactionRow[] = [
  ["Halima Sule", "Completed", "Trip payment", "Card", 6300, "none", "09:41", "TR-98142"],
  ["Blessing Okoro", "Failed", "Driver payment", "Opay", 86400, "debit", "09:02", "PO-55120"],
  ["Ibrahim Yusuf", "Paid", "Driver payment", "GTBank", 42150, "debit", "08:58", "PO-55119"],
  ["Halima Sule", "Processing", "Refund", "Card", 1350, "debit", "08:56", "RF-2232"],
  ["Kunle Ade", "Completed", "Commission", "From earnings", 1240, "credit", "08:48", "TR-98422"],
  ["Chiamaka Obi", "Completed", "Wallet top-up", "Card", 10000, "credit", "08:45", "Wallet"],
  ["Tunde Bakare", "Completed", "Trip payment", "Cash", 3900, "none", "08:40", "TR-98444"],
  ["Rabiu Hassan", "Completed", "Commission", "Paid in app", 8940, "credit", "08:37", "DRV-88414"],
  ["Emeka Obi", "Paid", "Driver payment", "Access", 61300, "debit", "08:35", "PO-55118"],
  ["Kemi Alabi", "Completed", "Refund", "Ride credit", 500, "debit", "08:31", "RF-2227"],
  ["Seun Adeyemi", "Completed", "Trip payment", "Wallet", 4450, "none", "08:29", "TR-98391"],
  ["Lami Garba", "Processing", "Driver payment", "Kuda", 38900, "debit", "08:27", "PO-55117"],
  ["Grace Udo", "Completed", "Trip payment", "Card", 7800, "none", "08:24", "TR-98377"],
  ["Musa Abdullahi", "Completed", "Wallet top-up", "Transfer", 5000, "credit", "08:20", "Wallet"],
  ["Zara Ahmed", "Failed", "Driver payment", "Opay", 73450, "debit", "08:18", "PO-55112"],
  ["Aisha Bello", "Completed", "Trip payment", "Card", 5600, "none", "08:15", "TR-98340"],
  ["Yemi Bakare", "Completed", "Commission", "From earnings", 920, "credit", "08:12", "TR-98330"],
  ["Ngozi Nwosu", "Completed", "Refund", "Ride credit", 2400, "debit", "08:09", "RF-2219"],
  ["Victor Eze", "Paid", "Driver payment", "First Bank", 29600, "debit", "08:05", "PO-55113"],
  ["Folake Ojo", "Completed", "Trip payment", "Cash", 2750, "none", "08:01", "TR-98301"],
  ["Daniel Ike", "Completed", "Trip payment", "Wallet", 3300, "none", "07:58", "TR-98288"],
  ["Chinedu Eze", "Completed", "Wallet top-up", "Card", 15000, "credit", "07:52", "Wallet"],
  ["Peter Johnson", "Paid", "Driver payment", "GTBank", 33100, "debit", "07:48", "PO-55111"],
  ["Samuel Ade", "Completed", "Trip payment", "Cash", 4100, "none", "07:41", "TR-98260"],
];

export const transactions: Transaction[] = transactionRows.map(
  ([name, status, type, method, amount, direction, time, reference], i) => ({
    id: `TX-${93244 - i}`,
    name,
    reference,
    status,
    type,
    method,
    amount,
    direction,
    time: at(time),
  }),
);

// name, status, mode, bank, last 4 digits, amount, time
type PayoutRow = [string, string, string, string, string, number, string];

const payoutRows: PayoutRow[] = [
  ["Blessing Okoro", "Failed", "Automatic", "Opay", "7731", 86400, "09:02"],
  ["Ibrahim Yusuf", "Paid", "Manual", "GTBank", "4821", 42150, "08:58"],
  ["Emeka Obi", "Paid", "Automatic", "Access", "1094", 61300, "08:55"],
  ["Lami Garba", "Processing", "Automatic", "Kuda", "3382", 38900, "08:54"],
  ["Patience Ola", "On hold", "Manual", "Zenith", "6620", 120000, "08:51"],
  ["Obinna Nwafor", "Paid", "Automatic", "UBA", "2217", 54780, "08:47"],
  ["Sade Martins", "Processing", "Automatic", "Moniepoint", "9043", 47200, "08:45"],
  ["Victor Eze", "Paid", "Manual", "First Bank", "5518", 29600, "08:41"],
  ["Zara Ahmed", "Failed", "Automatic", "Opay", "1176", 73450, "08:38"],
  ["Peter Johnson", "Paid", "Automatic", "GTBank", "8854", 33100, "08:36"],
  ["Fatima Bello", "Paid", "Manual", "Access", "4402", 18500, "08:30"],
  ["Joy Adamu", "Paid", "Automatic", "Kuda", "6271", 66820, "08:28"],
  ["Ngozi Udo", "Processing", "Automatic", "Zenith", "3019", 44000, "08:25"],
  ["Rabiu Hassan", "Paid", "Manual", "UBA", "7740", 25300, "08:21"],
  ["Tobi Ige", "Paid", "Automatic", "Opay", "5582", 39950, "08:18"],
  ["Yemi Bakare", "Paid", "Automatic", "Moniepoint", "2093", 57600, "08:16"],
  ["Chidinma Eze", "Paid", "Manual", "First Bank", "8137", 21000, "08:11"],
  ["Kunle Ade", "On hold", "Automatic", "GTBank", "6650", 48300, "08:07"],
  ["Musa Sani", "Paid", "Automatic", "Access", "3321", 82180, "08:04"],
  ["Aminu Bala", "Paid", "Automatic", "Kuda", "9902", 36700, "08:00"],
  ["Hauwa Ibrahim", "Paid", "Manual", "Zenith", "1450", 27400, "07:56"],
  ["Gbenga Alli", "Processing", "Automatic", "UBA", "7788", 51200, "07:52"],
];

function buildPayout(
  [name, status, mode, bank, accountLast4, amount, time]: PayoutRow,
  i: number,
): DriverPayment {
  const first = name.split(" ")[0];
  const history: PayoutHistoryEntry[] = [
    {
      id: `ph-${i}-1`,
      text: "Weekly payment created from their earnings",
      time: at(shift(time, -2)),
    },
    { id: `ph-${i}-2`, text: `Sent to ${bank}`, time: at(shift(time, -1)) },
  ];

  let failureReason: string | undefined;

  if (status === "Paid") {
    history.push({ id: `ph-${i}-3`, text: `Arrived in the ${bank} account`, time: at(time) });
  } else if (status === "Processing") {
    history.push({ id: `ph-${i}-3`, text: `Waiting for ${bank} to confirm`, time: at(time) });
  } else if (status === "On hold") {
    history.push({ id: `ph-${i}-3`, text: "Held for manual review", time: at(time) });
  } else if (status === "Failed") {
    failureReason = `The bank returned this payment: the account name doesn’t match. ${first} changed banks recently. We’ve asked them in the app and by email to update their payout account.`;
    history.push(
      {
        id: `ph-${i}-3`,
        text: "Returned by the bank · name mismatch",
        time: at(time),
        tone: "danger",
      },
      {
        id: `ph-${i}-4`,
        text: "Money returned to their Roelit wallet. Nothing is lost.",
        time: at(time),
      },
      {
        id: `ph-${i}-5`,
        text: `${first} notified in the app and by email to update their bank details`,
        time: at(shift(time, 1)),
      },
    );
  }

  return {
    id: `PO-${55120 - i}`,
    driverId: `DRV-${88428 + i * 7}`,
    driverName: name,
    status,
    mode,
    schedule: "Weekly payouts",
    bank,
    accountLast4,
    accountName: name,
    bankUpdatedAt: "2026-11-12T00:00:00",
    amount,
    fee: 100,
    sentAt: at(time),
    failureReason,
    history,
  };
}

export const driverPayments: DriverPayment[] = payoutRows.map(buildPayout);

type BalanceRow = [string, string, string, number, number];

const balanceRows: BalanceRow[] = [
  ["Kunle Ade", "Lagos", "2026-11-20", 9, 14250],
  ["Uche Kalu", "Abuja", "2026-11-18", 11, 5137],
  ["Rabiu Hassan", "Abuja", "2026-11-22", 7, 8274],
  ["Tobi Ige", "Lagos", "2026-11-16", 13, 11411],
  ["Yemi Bakare", "Lagos", "2026-11-19", 10, 14548],
  ["Ngozi Udo", "Abuja", "2026-11-23", 6, 17685],
  ["Chidinma Eze", "Lagos", "2026-11-16", 13, 2822],
  ["Musa Sani", "Abuja", "2026-11-20", 9, 6959],
  ["Joy Adamu", "Abuja", "2026-11-24", 5, 9096],
  ["Aminu Bala", "Abuja", "2026-11-17", 12, 12233],
  ["Femi Adebayo", "Lagos", "2026-11-21", 8, 15370],
  ["Hauwa Ibrahim", "Abuja", "2026-11-25", 4, 18507],
  ["Sogun Ola", "Lagos", "2026-11-18", 11, 3644],
  ["Chika Nnadi", "Abuja", "2026-11-22", 7, 6781],
  ["Bello Usman", "Abuja", "2026-11-16", 13, 9918],
  ["Ruth Okafor", "Lagos", "2026-11-19", 10, 13055],
  ["Gbenga Alli", "Lagos", "2026-11-23", 6, 16192],
  ["Esther Ojo", "Lagos", "2026-11-16", 13, 19329],
  ["Ahmed Lawal", "Abuja", "2026-11-20", 9, 4466],
  ["Nkechi Obi", "Abuja", "2026-11-24", 5, 7603],
  ["Adamu Musa", "Abuja", "2026-11-21", 8, 5320],
  ["Funke Bello", "Lagos", "2026-11-25", 4, 10440],
];

function buildBalance(
  [name, city, owingSince, owingDays, amountOwed]: BalanceRow,
  i: number,
): DriverBalance {
  const first = name.split(" ")[0];
  const fromEarnings = i === 0 ? 3180 : Math.round((amountOwed * (0.1 + (i % 4) * 0.08)) / 10) * 10;
  const paidInApp = i === 0 ? 0 : i % 3 === 0 ? Math.round((amountOwed * 0.1) / 10) * 10 : 0;
  const paused = amountOwed > 10000 && owingDays > 7;

  return {
    driverId: `DRV-${88400 + i * 7}`,
    name,
    city,
    cashPaused: paused,
    owingSince,
    owingDays,
    amountOwed,
    fromEarnings,
    paidInApp,
    cashTrips: 3 + ((i * 7) % 25),
    firstTripAt: "2026-11-18T00:00:00",
    note: paused
      ? `Cash trips are paused because ${first} has owed more than ₦10,000 for over 7 days. They turn back on by themselves once they settle in the Driver app or their earnings cover the balance.`
      : undefined,
    lastReminder: i % 4 === 3 ? undefined : { time: at("08:00"), channel: "in app" },
    activity: [
      {
        id: `ba-${i}-1`,
        text: `${formatMoney(1240)} taken from card trip TR-98422`,
        time: at("07:48"),
      },
      ...(paused
        ? [
            {
              id: `ba-${i}-2`,
              text: "Cash trips paused automatically",
              time: "2026-11-25T09:50:00",
            },
          ]
        : []),
      {
        id: `ba-${i}-3`,
        text: `Owes ${formatMoney(980)} commission on cash trip TR-98190`,
        time: "2026-11-24T18:12:00",
      },
      {
        id: `ba-${i}-4`,
        text: `Owes ${formatMoney(1160)} commission on cash trip TR-98102`,
        time: "2026-11-24T14:30:00",
      },
    ],
  };
}

export const driverBalances: DriverBalance[] = balanceRows.map(buildBalance);

type RefundRow = [string, string, string, string | undefined, number, string];

const refundRows: RefundRow[] = [
  ["Musa Abdullahi", "Completed", "Card", "•••• 2290", 7800, "Ada N. · Ops"],
  ["Halima Sule", "Completed", "Card", "•••• 4417", 2413, "Biobele O."],
  ["Ngozi Nwosu", "Completed", "Ride credit", undefined, 4326, "Tolu A. · Ops"],
  ["Grace Udo", "Completed", "Ride credit", undefined, 6239, "Ada N. · Ops"],
  ["Kemi Alabi", "Completed", "Card", "•••• 9015", 8152, "Ada N. · Ops"],
  ["Seun Adeyemi", "Processing", "Card", "•••• 3360", 10065, "Tolu A. · Ops"],
  ["Aisha Bello", "Completed", "Wallet", undefined, 1978, "Biobele O."],
  ["Zainab Musa", "Completed", "Ride credit", undefined, 891, "Tolu A. · Ops"],
  ["Folake Ojo", "Completed", "Card", "•••• 7714", 3804, "Ada N. · Ops"],
  ["David Okon", "Completed", "Card", "•••• 5582", 8717, "Ada N. · Ops"],
  ["Tunde Bakare", "Processing", "Card", "•••• 2290", 7630, "Tolu A. · Ops"],
  ["Ifeoma Eze", "Completed", "Card", "•••• 4417", 9543, "Biobele O."],
  ["Bayo Ojo", "Completed", "Ride credit", undefined, 1456, "Tolu A. · Ops"],
  ["Rukayat Sani", "Completed", "Ride credit", undefined, 369, "Ada N. · Ops"],
  ["Chinedu Okeke", "Completed", "Card", "•••• 9015", 3282, "Ada N. · Ops"],
  ["Mariam Yusuf", "Processing", "Card", "•••• 3360", 6195, "Tolu A. · Ops"],
  ["Toiani Ade", "Completed", "Wallet", undefined, 7108, "Biobele O."],
  ["Ekene Obi", "Completed", "Ride credit", undefined, 9021, "Ada N. · Ops"],
  ["Hadiza Bello", "Completed", "Card", "•••• 7714", 10934, "Ada N. · Ops"],
  ["Femi Johnson", "Completed", "Card", "•••• 5582", 847, "Ada N. · Ops"],
  ["Daniel Ike", "Completed", "Wallet", undefined, 2200, "Biobele O."],
  ["Samuel Ade", "Completed", "Card", "•••• 2290", 4800, "Tolu A. · Ops"],
];

const refundRoutes = [
  "Garki → Nnamdi Azikiwe Airport",
  "Wuse 2 → Maitama",
  "Yaba → Victoria Island",
  "Lekki Phase 1 → Ikeja GRA",
  "Gwarinpa → Jabi Lake Mall",
];

const refundReasons = [
  "Driver never arrived; rider was charged",
  "Trip cancelled by the driver after payment",
  "Charged twice for the same trip",
  "Wrong fare after a route change",
  "Rider ended the trip early",
];

const refundDrivers: [string, string][] = [
  ["Kunle Ade", "ABJ 214 KT"],
  ["Ibrahim Yusuf", "ABJ 482 FK"],
  ["Tobi Ige", "KTU 558 FL"],
  ["Lami Garba", "LSD 921 KR"],
  ["Emeka Obi", "GWA 116 LC"],
];

const issuerDetail: Record<string, string> = {
  "Ada N. · Ops": "Ada Nwankwo · from the support chat",
  "Tolu A. · Ops": "Tolu Adebayo · from the support chat",
  "Biobele O.": "Biobele Owen · from the admin panel",
};

function buildRefund(
  [riderName, status, method, methodDetail, amount, issuedBy]: RefundRow,
  i: number,
): Refund {
  const toCard = method === "Card";
  const [driverName, vehiclePlate] = refundDrivers[i % refundDrivers.length];

  return {
    id: `RF-${2231 - i}`,
    requestId: `RL-${1047 - i}`,
    riderName,
    status,
    method,
    methodDetail,
    amount,
    issuedBy,
    issuedByDetail: issuerDetail[issuedBy] ?? issuedBy,
    processedAt: at(shift("04:58", i * 7)),
    kind: "Full refund",
    destination: toCard
      ? `back to card ${methodDetail}`
      : method === "Wallet"
        ? "back to the Roelit wallet"
        : "as ride credit in the Roelit wallet",
    arrivalNote: toCard ? "reaches the bank in 3–5 working days" : "available straight away",
    note: "Card payments are refunded to the card. Cash and wallet payments are refunded as ride credit in the rider’s Roelit wallet straight away.",
    reason: refundReasons[i % refundReasons.length],
    route: refundRoutes[i % refundRoutes.length],
    driverName,
    vehiclePlate,
    chargedAmount: amount,
    chargedWith: toCard ? `Card ${methodDetail}` : method,
  };
}

export const refunds: Refund[] = refundRows.map(buildRefund);
