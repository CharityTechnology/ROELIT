import { Banknote, Car, FileText, Headphones, Route, ShieldAlert, UserRound } from "lucide-react";
import { PageHeader } from "@/components/shared-components/page-header";
import { KpiCard } from "@/components/shared-components/kpi-card";
import { QueueCard } from "@/features/overview/components/queue-card";
import { TripsChart } from "@/features/overview/components/trips-chart";
import { PayoutsCard, type PayoutRow } from "@/features/overview/components/payout-card";
import { RecentTrips, type TripRow } from "@/features/overview/components/recent-trips";
import { DateRangePicker } from "@/features/overview/components/date-range-picker";
import { AddStaffDialog } from "@/features/overview/components/add-staff-dialog";

const adminName = "Biobele";
const kpis = [
  {
    icon: Car,
    label: "Active trips",
    value: "1,248",
    change: "+8.4%",
    period: "vs this time yesterday",
  },
  {
    icon: UserRound,
    label: "Drivers online",
    value: "3,912",
    change: "+6.1%",
    period: "vs yesterday",
  },
  { icon: Route, label: "Trips today", value: "18,430", change: "+12.9%", period: "vs yesterday" },
  {
    icon: Banknote,
    label: "Revenue today",
    value: "₦24.8M",
    change: "+14.2%",
    period: "vs yesterday",
  },
];
const bars = [40, 28, 22, 34, 52, 74, 88, 80, 96, 110, 92, 76];
const labels = ["12AM", "2", "4", "6", "8", "10", "12PM", "2", "4", "6", "8", "10"];
const payouts: PayoutRow[] = [
  { label: "Pending driver payouts", amount: "₦4,210,500", status: "Pending", tone: "warning" },
  { label: "Settled today", amount: "₦18,640,000", status: "Resolved", tone: "success" },
  { label: "Outstanding commission", amount: "₦1,120,800", status: "Escalated", tone: "danger" },
  { label: "Refunds this week", amount: "₦312,400", status: "In review", tone: "info" },
];
const trips: TripRow[] = [
  {
    id: "TR-98431",
    rider: "Amina Okafor",
    initials: "AO",
    status: "Live",
    tone: "success",
    route: "Yaba → Victoria Island",
    started: "2 min ago",
    fare: "₦4,200",
  },
  {
    id: "TR-98430",
    rider: "Chinedu Eze",
    initials: "CE",
    status: "Live",
    tone: "success",
    route: "Wuse 2 → Maitama",
    started: "6 min ago",
    fare: "₦2,850",
  },
  {
    id: "TR-98427",
    rider: "Tolu Adebayo",
    initials: "TA",
    status: "Resolved",
    tone: "success",
    route: "Gwarinpa → Jabi Lake Mall",
    started: "18 min ago",
    fare: "₦3,600",
  },
  {
    id: "TR-98425",
    rider: "Blessing Ola",
    initials: "BO",
    status: "Escalated",
    tone: "danger",
    route: "Garki → Airport Road",
    started: "24 min ago",
    fare: "₦9,400",
  },
];

export default function Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good Morning ${adminName}!`}
        subtitle="Here's an overview of how Roelit is performing today."
      />
      <div className="flex items-center gap-3 lg:hidden">
        <DateRangePicker />
        <div className="flex-1 [&>button]:w-full">
          <AddStaffDialog />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiCard key={k.label} {...k} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="bg-card rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold">Live map</h2>
            <span className="bg-success/10 text-chart-1 dark:text-success rounded-full px-2 py-0.5 text-[11px]">
              ● Live
            </span>
            <span className="text-muted-foreground ml-auto text-[11px]">
              1,248 trips · 3,912 drivers online
            </span>
          </div>
          <img
            src="/images/map.png"
            alt="Live map"
            className="bg-muted mt-4 h-72 w-full rounded-xl object-cover"
          />
        </div>

        <div className="space-y-4">
          <QueueCard
            icon={FileText}
            tint="bg-blue-500/10 text-blue-600"
            title="Verification queue"
            count={43}
            note="drivers waiting · oldest 2 days"
            action="Review"
          />
          <QueueCard
            icon={ShieldAlert}
            tint="bg-destructive/10 text-destructive"
            title="Open SOS"
            count={6}
            note="2 high priority · avg response 1m 40s"
            action="Respond"
          />
          <QueueCard
            icon={Headphones}
            tint="bg-warning/10 text-warning"
            title="Support cases"
            count={128}
            note="34 new today · 9 overdue"
            action="Open queue"
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <TripsChart total="58,420 trips" bars={bars} labels={labels} />
        <PayoutsCard rows={payouts} />
      </div>

      <RecentTrips rows={trips} />
    </div>
  );
}
