import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type TripTableRow = {
  id: string;
  rider: string;
  initials: string;
  status: string;
  tone: StatusTone;
  route: string;
  date: string;
  fare: string;
};

function Avatar({ text }: { text: string }) {
  return (
    <span className="bg-success/10 text-chart-1 dark:text-success flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
      {text}
    </span>
  );
}

export function TripsTable({
  rows,
  query,
  onClear,
}: {
  rows: TripTableRow[];
  query?: string;
  onClear?: () => void;
}) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-5 py-20 text-center">
        <p className="text-xs font-semibold">
          {query ? `No trips match “${query}”` : "No trips found"}
        </p>
        <p className="text-muted-foreground max-w-xs text-[11px]">
          Check the trip ID, or clear your search and filters to see every trip.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
          className="mt-1 h-7 rounded-full text-[11px]"
        >
          Clear search
        </Button>
      </div>
    );
  }

  return (
    <div className="max-h-[560px] overflow-auto">
      <table className="hidden w-full text-[11px] md:table">
        <thead>
          <tr className="text-muted-foreground text-left">
            {["Rider", "Status", "Route", "Date & time", "Fare", "Actions"].map((h) => (
              <th key={h} className="bg-muted sticky top-0 z-10 px-5 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-border border-b last:border-0">
              <td className="px-5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar text={r.initials} />
                  <div>
                    <p className="font-semibold">{r.rider}</p>
                    <p className="text-muted-foreground text-[10px]">{r.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-2.5">
                <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
              </td>
              <td className="px-5 py-2.5">{r.route}</td>
              <td className="px-5 py-2.5">{r.date}</td>
              <td className="px-5 py-2.5">{r.fare}</td>
              <td className="px-5 py-2.5 font-semibold">
                <Link href={`/trips/${r.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="md:hidden">
        {rows.map((r) => (
          <li key={r.id} className="border-border flex items-center gap-3 border-t px-4 py-3">
            <Avatar text={r.initials} />
            <div className="min-w-0 flex-1 text-xs">
              <p className="font-semibold">{r.rider}</p>
              <p className="text-muted-foreground truncate text-[11px]">{r.route}</p>
            </div>
            <div className="space-y-1 text-right text-xs">
              <p className="font-semibold">{r.fare}</p>
              <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
