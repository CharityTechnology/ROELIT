import { Button } from "@/components/ui/button";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type SafetyCase = {
  id: string;
  tripId: string;
  name: string;
  initials: string;
  status: string;
  tone: StatusTone;
  kind: "SOS" | "Report" | "Flag";
  type: string;
  reported: string;
  assigned: string;
};

function Avatar({ text }: { text: string }) {
  return (
    <span className="bg-success/10 text-chart-1 dark:text-success flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
      {text}
    </span>
  );
}

export function SafetyTable({
  rows,
  query,
  onOpen,
  onClear,
}: {
  rows: SafetyCase[];
  query?: string;
  onOpen: (c: SafetyCase) => void;
  onClear: () => void;
}) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-5 py-20 text-center">
        <p className="text-xs font-semibold">
          {query ? `No cases match “${query}”` : "No cases found"}
        </p>
        <p className="text-muted-foreground max-w-xs text-[11px]">
          Clear your search and filters to see every case.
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
            {["Raised by", "Status", "Type", "Reported", "Assigned to", "Actions"].map((h) => (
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
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-muted-foreground text-[10px]">
                      {r.id} · {r.tripId}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-2.5">
                <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
              </td>
              <td className="px-5 py-2.5">{r.type}</td>
              <td className="px-5 py-2.5">{r.reported}</td>
              <td className="px-5 py-2.5">{r.assigned}</td>
              <td className="px-5 py-2.5">
                <button type="button" onClick={() => onOpen(r)} className="font-semibold">
                  Open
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
              onClick={() => onOpen(r)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
            >
              <Avatar text={r.initials} />
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-semibold">{r.name}</p>
                <p className="text-muted-foreground truncate text-[11px]">{r.type}</p>
              </div>
              <div className="space-y-1 text-right text-xs">
                <p className="text-muted-foreground text-[11px]">{r.reported}</p>
                <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
