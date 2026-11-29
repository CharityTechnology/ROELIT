"use client";

import * as React from "react";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { FilterSelect } from "@/components/shared-components/filter-select";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { TripsTable, type TripTableRow } from "@/features/trips/components/trips-table";
import { cn } from "@/lib/utils";
import { ExportTripsDialog } from "@/features/trips/components/export-trips-dialog";

const rows: TripTableRow[] = [
  {
    id: "TR-98431",
    rider: "Amina Okafor",
    initials: "AO",
    status: "Live",
    tone: "success",
    route: "Yaba → Victoria Island",
    date: "Today, 10:24 AM",
    fare: "₦4,200",
  },
  {
    id: "TR-98430",
    rider: "Chinedu Eze",
    initials: "CE",
    status: "Pending",
    tone: "warning",
    route: "Wuse 2 → Maitama",
    date: "Today, 10:21 AM",
    fare: "₦2,850",
  },
  {
    id: "TR-98427",
    rider: "Tolu Adebayo",
    initials: "TA",
    status: "Completed",
    tone: "success",
    route: "Gwarinpa → Jabi Lake Mall",
    date: "Today, 10:06 AM",
    fare: "₦3,600",
  },
  {
    id: "TR-98425",
    rider: "Blessing Ola",
    initials: "BO",
    status: "Escalated",
    tone: "danger",
    route: "Garki → Airport Road",
    date: "Today, 10:01 AM",
    fare: "₦9,400",
  },
  {
    id: "TR-98421",
    rider: "Nicole Owen",
    initials: "NO",
    status: "Completed",
    tone: "success",
    route: "Asokoro → Wuse Market",
    date: "Today, 9:52 AM",
    fare: "₦2,300",
  },
  {
    id: "TR-98419",
    rider: "Daniel Ike",
    initials: "DI",
    status: "Cancelled",
    tone: "danger",
    route: "Kubwa → Central Area",
    date: "Today, 9:40 AM",
    fare: "₦0",
  },
  {
    id: "TR-98416",
    rider: "Zainab Musa",
    initials: "ZM",
    status: "Completed",
    tone: "success",
    route: "Garki → Jabi",
    date: "Today, 9:31 AM",
    fare: "₦3,100",
  },
  {
    id: "TR-98412",
    rider: "Ifeanyi Obi",
    initials: "IO",
    status: "Completed",
    tone: "success",
    route: "Lugbe → Area 1",
    date: "Today, 9:18 AM",
    fare: "₦3,900",
  },
  {
    id: "TR-98409",
    rider: "Halima Bello",
    initials: "HB",
    status: "Completed",
    tone: "success",
    route: "Utako → Maitama",
    date: "Today, 9:02 AM",
    fare: "₦2,450",
  },
  {
    id: "TR-98405",
    rider: "Samuel Ade",
    initials: "SA",
    status: "Completed",
    tone: "success",
    route: "Life Camp → Garki",
    date: "Today, 8:55 AM",
    fare: "₦4,750",
  },
];

const statusOptions = ["In progress", "Completed", "Cancelled", "Disputed", "Refunded"];
const dateOptions = ["Today", "Yesterday", "Last 7 days", "Last 30 days"];
const vehicleOptions = ["Car", "Bike", "Van"];
const paymentOptions = ["Card", "Cash", "Wallet"];

function isInProgress(status: string) {
  return status === "Live" || status === "Pending";
}

export default function Page() {
  const [tab, setTab] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [date, setDate] = React.useState<string[]>(["Last 7 days"]);
  const [vehicle, setVehicle] = React.useState<string[]>([]);
  const [payment, setPayment] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);

  const countOf = (s: string) => rows.filter((r) => r.status === s).length;

  const tabs = [
    { key: "all", label: `All (${rows.length})` },
    {
      key: "In progress",
      label: `In progress (${rows.filter((r) => isInProgress(r.status)).length})`,
    },
    { key: "Completed", label: `Completed (${countOf("Completed")})` },
    { key: "Cancelled", label: `Cancelled (${countOf("Cancelled")})` },
    { key: "Disputed", label: `Disputed (${countOf("Disputed")})` },
  ];

  const filtered = rows.filter((r) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || `${r.id} ${r.rider} ${r.route}`.toLowerCase().includes(q);
    const matchesTab =
      tab === "all" || r.status === tab || (tab === "In progress" && isInProgress(r.status));
    const matchesStatus =
      status.length === 0 ||
      status.includes(r.status) ||
      (status.includes("In progress") && isInProgress(r.status));
    return matchesQuery && matchesTab && matchesStatus;
  });

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function clearAll() {
    setQuery("");
    setStatus([]);
    setTab("all");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="All trips"
          subtitle="Here's every trip taken on Roelit, past and present."
        />
        <ExportTripsDialog tripCount={filtered.length} />
      </div>

      <div className="bg-card overflow-hidden rounded-2xl">
        <div className="border-border flex gap-5 overflow-x-auto border-b px-5 pt-4 text-[11px]">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setTab(t.key);
                setPage(1);
              }}
              className={cn(
                "pb-3 whitespace-nowrap",
                tab === t.key ? "border-primary border-b-2 font-semibold" : "text-muted-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="border-border bg-card focus-within:border-ring flex h-8 items-center gap-2 rounded-lg border px-3 lg:w-72">
            <Search className="text-muted-foreground size-3.5" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by trip ID, rider or driver"
              className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterSelect
              label="Status"
              options={statusOptions}
              value={status}
              onChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
            />
            <FilterSelect label="Date" options={dateOptions} value={date} onChange={setDate} />
            <FilterSelect
              label="Vehicle"
              options={vehicleOptions}
              value={vehicle}
              onChange={setVehicle}
            />
            <FilterSelect
              label="Payment"
              options={paymentOptions}
              value={payment}
              onChange={setPayment}
            />
          </div>
        </div>

        <TripsTable rows={pageRows} query={query.trim()} onClear={clearAll} />

        <PaginationBar
          total={filtered.length}
          page={safePage}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(s) => {
            setPageSize(s);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
}
