import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Applicant } from "../types";
import { applicantTone, getInitials, verifiedCount } from "../utils";

const headers = ["Applicant", "Status", "Vehicle", "Submitted", "Documents", "Actions"];

function Avatar({ text }: { text: string }) {
  return (
    <span className="bg-success/10 text-chart-1 dark:text-success flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
      {text}
    </span>
  );
}

function HeaderRow() {
  return (
    <tr className="text-muted-foreground text-left">
      {headers.map((h) => (
        <th key={h} className="bg-muted sticky top-0 z-10 px-5 py-2.5 font-semibold">
          {h}
        </th>
      ))}
    </tr>
  );
}

export function VerificationTable({
  rows,
  empty,
  query,
  onReview,
  onClear,
}: {
  rows: Applicant[];
  empty?: boolean;
  query?: string;
  onReview?: (a: Applicant) => void;
  onClear?: () => void;
}) {
  if (empty) {
    return (
      <div>
        <table className="hidden w-full text-[11px] md:table">
          <thead>
            <HeaderRow />
          </thead>
        </table>
        <div className="flex flex-col items-center gap-1.5 px-5 py-32 text-center">
          <p className="text-xs font-semibold">No drivers waiting</p>
          <p className="text-muted-foreground max-w-xs text-[11px]">
            New applications from the Driver app will show up here.
          </p>
        </div>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-5 py-20 text-center">
        <p className="text-xs font-semibold">
          {query ? `No applicants match “${query}”` : "No applications found"}
        </p>
        <p className="text-muted-foreground max-w-xs text-[11px]">
          Check the name, phone or driver ID, or clear your search and filters.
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
          <HeaderRow />
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id} className="border-border border-b last:border-0">
              <td className="px-5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar text={getInitials(a.name)} />
                  <div>
                    <p className="font-semibold">{a.name}</p>
                    <p className="text-muted-foreground text-[10px]">{a.driverId}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-2.5">
                <StatusBadge tone={applicantTone[a.status]}>{a.status}</StatusBadge>
              </td>
              <td className="px-5 py-2.5">
                {a.vehicle.makeModel} · {a.vehicle.plate}
              </td>
              <td className="px-5 py-2.5">{a.appliedAgo}</td>
              <td className="px-5 py-2.5">
                {verifiedCount(a)} of {a.documents.length}
              </td>
              <td className="px-5 py-2.5">
                <button type="button" onClick={() => onReview?.(a)} className="font-semibold">
                  Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="md:hidden">
        {rows.map((a) => (
          <li key={a.id} className="border-border border-t">
            <button
              type="button"
              onClick={() => onReview?.(a)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
            >
              <Avatar text={getInitials(a.name)} />
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-semibold">{a.name}</p>
                <p className="text-muted-foreground truncate text-[11px]">
                  {a.vehicle.makeModel} · {a.vehicle.plate}
                </p>
              </div>
              <div className="space-y-1 text-right text-xs">
                <p className="text-muted-foreground text-[11px]">
                  {verifiedCount(a)} of {a.documents.length} docs
                </p>
                <StatusBadge tone={applicantTone[a.status]}>{a.status}</StatusBadge>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
