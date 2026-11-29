import type { Column } from "@/components/shared-components/data-table";
import { PersonCell } from "@/components/shared-components/person-cell";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { DriverBalance, DriverPayment, Refund, Transaction } from "../types";
import { formatClock, formatMoney, formatShortDay, plural, recoveredOf, toneFor } from "../utils";

function ViewButton({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="font-semibold">
      View
    </button>
  );
}

export function transactionColumns(onView?: (t: Transaction) => void): Column<Transaction>[] {
  return [
    {
      key: "party",
      header: "Rider or driver",
      cell: (t) => (
        <PersonCell name={t.name} sub={t.reference ? `${t.id} · ${t.reference}` : t.id} />
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (t) => <StatusBadge tone={toneFor(t.status)}>{t.status}</StatusBadge>,
    },
    { key: "type", header: "Type", cell: (t) => `${t.type} · ${t.method}` },
    { key: "amount", header: "Amount", cell: (t) => formatMoney(t.amount, t.direction) },
    { key: "time", header: "Time", cell: (t) => formatClock(t.time) },
    { key: "actions", header: "Actions", cell: (t) => <ViewButton onClick={() => onView?.(t)} /> },
  ];
}

export function payoutColumns(onView?: (p: DriverPayment) => void): Column<DriverPayment>[] {
  return [
    {
      key: "driver",
      header: "Driver",
      cell: (p) => <PersonCell name={p.driverName} sub={`${p.id} · ${p.mode}`} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (p) => <StatusBadge tone={toneFor(p.status)}>{p.status}</StatusBadge>,
    },
    { key: "bank", header: "Bank account", cell: (p) => `${p.bank} •••• ${p.accountLast4}` },
    { key: "amount", header: "Amount", cell: (p) => formatMoney(p.amount) },
    { key: "sent", header: "Sent", cell: (p) => formatClock(p.sentAt) },
    { key: "actions", header: "Actions", cell: (p) => <ViewButton onClick={() => onView?.(p)} /> },
  ];
}

export function balanceColumns(onView?: (b: DriverBalance) => void): Column<DriverBalance>[] {
  return [
    {
      key: "driver",
      header: "Driver",
      cell: (b) => <PersonCell name={b.name} sub={b.driverId} />,
    },
    {
      key: "since",
      header: "Owing since",
      cell: (b) => `${formatShortDay(b.owingSince)} · ${plural(b.owingDays, "day")}`,
    },
    { key: "owed", header: "Amount owed", cell: (b) => formatMoney(b.amountOwed) },
    { key: "recovered", header: "Recovered", cell: (b) => formatMoney(recoveredOf(b)) },
    { key: "actions", header: "Actions", cell: (b) => <ViewButton onClick={() => onView?.(b)} /> },
  ];
}

export function refundColumns(onView?: (r: Refund) => void): Column<Refund>[] {
  return [
    {
      key: "rider",
      header: "Rider",
      cell: (r) => <PersonCell name={r.riderName} sub={`${r.id} · ${r.requestId}`} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (r) => <StatusBadge tone={toneFor(r.status)}>{r.status}</StatusBadge>,
    },
    {
      key: "method",
      header: "Method",
      cell: (r) => (r.methodDetail ? `${r.method} ${r.methodDetail}` : r.method),
    },
    { key: "amount", header: "Amount", cell: (r) => formatMoney(r.amount) },
    { key: "issuedBy", header: "Issued by", cell: (r) => r.issuedBy },
    { key: "actions", header: "Actions", cell: (r) => <ViewButton onClick={() => onView?.(r)} /> },
  ];
}
