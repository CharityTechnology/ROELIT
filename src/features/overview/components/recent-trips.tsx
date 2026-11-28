import Link from "next/link";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type TripRow = {
  id: string;
  rider: string;
  initials: string;
  status: string;
  tone: StatusTone;
  route: string;
  started: string;
  fare: string;
};

function Avatar({ text }: { text: string }) {
  return (
    <span className="bg-success/10 text-chart-1 dark:text-success flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold">
      {text}
    </span>
  );
}

export function RecentTrips({ rows }: { rows: TripRow[] }) {
  return (
    <div className="bg-card overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between p-5">
        <h2 className="text-sm font-semibold">Recent trips</h2>
        <Link href="/trips/all" className="text-xs font-semibold underline">
          View all trips
        </Link>
      </div>

      <table className="hidden w-full text-xs md:table">
        <thead className="bg-muted text-muted-foreground text-left">
          <tr>
            {["Rider", "Status", "Route", "Started", "Fare", "Actions"].map((h) => (
              <th key={h} className="px-5 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-border border-b last:border-0">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <Avatar text={r.initials} />
                  <div>
                    <p className="font-semibold">{r.rider}</p>
                    <p className="text-muted-foreground text-[11px]">{r.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3">
                <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
              </td>
              <td className="px-5 py-3">{r.route}</td>
              <td className="px-5 py-3">{r.started}</td>
              <td className="px-5 py-3">{r.fare}</td>
              <td className="px-5 py-3 font-semibold">View</td>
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
