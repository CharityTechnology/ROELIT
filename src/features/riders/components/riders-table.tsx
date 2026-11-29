import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Rider } from "../types";
import { formatJoined, getInitials, riderTone } from "../utils";

const headers = ["Rider", "Status", "Phone number", "Trips taken", "Joined", "Actions"];

function Avatar({ text }: { text: string }) {
  return (
    <span className="bg-success/10 text-chart-1 dark:text-success flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
      {text}
    </span>
  );
}

export function RidersTable({
  rows,
  query,
  onView,
  onClear,
}: {
  rows: Rider[];
  query?: string;
  onView?: (r: Rider) => void;
  onClear?: () => void;
}) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-5 py-20 text-center">
        <p className="text-xs font-semibold">
          {query ? `No riders match “${query}”` : "No riders found"}
        </p>
        <p className="text-muted-foreground max-w-xs text-[11px]">
          Check the name, phone or rider ID, or clear your search and filters.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
          className="mt-1 h-7 rounded-full text-[11px]"
        >
          Clear search and filters
        </Button>
      </div>
    );
  }

  return (
    <div className="max-h-[560px] overflow-auto">
      <table className="hidden w-full text-[11px] md:table">
        <thead>
          <tr className="text-muted-foreground text-left">
            {headers.map((h) => (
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
                  <Avatar text={getInitials(r.name)} />
                  <div>
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-muted-foreground text-[10px]">{r.riderId}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-2.5">
                <StatusBadge tone={riderTone[r.status]}>{r.status}</StatusBadge>
              </td>
              <td className="px-5 py-2.5">{r.phone}</td>
              <td className="px-5 py-2.5">{r.trips}</td>
              <td className="px-5 py-2.5">{formatJoined(r.joinedAt)}</td>
              <td className="px-5 py-2.5">
                <button type="button" onClick={() => onView?.(r)} className="font-semibold">
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="md:hidden">
        {rows.map((r) => (
          <li key={r.id} className="border-border border-t">
            <button
              type="button"
              onClick={() => onView?.(r)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
            >
              <Avatar text={getInitials(r.name)} />
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-semibold">{r.name}</p>
                <p className="text-muted-foreground truncate text-[11px]">{r.phone}</p>
              </div>
              <div className="space-y-1 text-right text-xs">
                <p className="text-muted-foreground text-[11px]">{r.trips} trips</p>
                <StatusBadge tone={riderTone[r.status]}>{r.status}</StatusBadge>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
