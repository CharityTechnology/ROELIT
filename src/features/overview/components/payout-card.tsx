import Link from "next/link";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type PayoutRow = { label: string; amount: string; status: string; tone: StatusTone };

export function PayoutsCard({ rows }: { rows: PayoutRow[] }) {
  return (
    <div className="bg-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Payouts</h2>
        <Link href="/payments" className="text-xs font-semibold underline">
          Go to payments
        </Link>
      </div>
      <ul className="mt-3">
        {rows.map((r) => (
          <li
            key={r.label}
            className="border-border flex items-center gap-3 border-b py-3 text-xs last:border-0"
          >
            <span className="flex-1">{r.label}</span>
            <span className="font-semibold">{r.amount}</span>
            <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
          </li>
        ))}
      </ul>
    </div>
  );
}
