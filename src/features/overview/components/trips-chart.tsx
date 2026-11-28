import Link from "next/link";

export function TripsChart({
  total,
  bars,
  labels,
}: {
  total: string;
  bars: number[];
  labels: string[];
}) {
  const max = Math.max(...bars);
  return (
    <div className="bg-card rounded-2xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold">Trips today</h2>
          <p className="text-muted-foreground text-[11px]">{total}</p>
        </div>
        <Link href="/trips/all" className="text-xs font-semibold underline">
          View details
        </Link>
      </div>
      <div className="mt-6 flex h-36 items-end gap-2">
        {bars.map((b, i) => (
          <div
            key={i}
            className="bg-chart-1 flex-1 rounded-sm"
            style={{ height: `${(b / max) * 100}%` }}
          />
        ))}
      </div>
      <div className="text-muted-foreground mt-2 flex justify-between text-[10px]">
        {labels.map((l, i) => (
          <span key={`${l}-${i}`}>{l}</span>
        ))}
      </div>
    </div>
  );
}
