"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Download, Search, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { FilterSelect } from "@/components/shared-components/filter-select";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { SafetyTable, type SafetyCase } from "@/features/safety/components/safety-table";
import { CaseDrawer } from "@/features/safety/components/case-drawer";
import { cn } from "@/lib/utils";

const initial: SafetyCase[] = [
  {
    id: "SOS-0418",
    tripId: "TR-98425",
    name: "Blessing Okoro",
    initials: "BO",
    status: "SOS live",
    tone: "danger",
    kind: "SOS",
    type: "SOS · During trip",
    reported: "2 min ago",
    assigned: "Biobele O.",
  },
  {
    id: "SOS-0417",
    tripId: "TR-98391",
    name: "Musa Abdullahi",
    initials: "MA",
    status: "SOS live",
    tone: "danger",
    kind: "SOS",
    type: "SOS · During trip",
    reported: "6 min ago",
    assigned: "Unassigned",
  },
  {
    id: "FLG-0212",
    tripId: "TR-98410",
    name: "Ibrahim Yusuf",
    initials: "IY",
    status: "In review",
    tone: "info",
    kind: "Flag",
    type: "Route deviation · 3.8 km",
    reported: "9 min ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1042",
    tripId: "TR-98377",
    name: "Chiamaka Obi",
    initials: "CO",
    status: "In review",
    tone: "info",
    kind: "Report",
    type: "Report · Dangerous driving",
    reported: "25 min ago",
    assigned: "Biobele O.",
  },
  {
    id: "FLG-0211",
    tripId: "TR-98366",
    name: "Lami Garba",
    initials: "LG",
    status: "Pending",
    tone: "warning",
    kind: "Flag",
    type: "Long stop · 14 min",
    reported: "31 min ago",
    assigned: "Unassigned",
  },
  {
    id: "SR-1041",
    tripId: "TR-98340",
    name: "Kemi Alabi",
    initials: "KA",
    status: "Escalated",
    tone: "danger",
    kind: "Report",
    type: "Report · Harassment",
    reported: "48 min ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1040",
    tripId: "TR-98322",
    name: "Obinna Nwafor",
    initials: "ON",
    status: "Pending",
    tone: "warning",
    kind: "Report",
    type: "Pickup area unsafe",
    reported: "1 hour ago",
    assigned: "Unassigned",
  },
  {
    id: "SR-1039",
    tripId: "TR-98301",
    name: "Halima Sule",
    initials: "HS",
    status: "In review",
    tone: "info",
    kind: "Report",
    type: "Report · Accident",
    reported: "2 hours ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1038",
    tripId: "TR-98268",
    name: "Sade Martins",
    initials: "SM",
    status: "Pending",
    tone: "warning",
    kind: "Report",
    type: "Report · Rider behaviour",
    reported: "3 hours ago",
    assigned: "Unassigned",
  },
  {
    id: "FLG-0210",
    tripId: "TR-98270",
    name: "Seun Adeyemi",
    initials: "SA",
    status: "In review",
    tone: "info",
    kind: "Flag",
    type: "Route deviation · 2.1 km",
    reported: "4 hours ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1037",
    tripId: "TR-98244",
    name: "Aisha Bello",
    initials: "AB",
    status: "Pending",
    tone: "warning",
    kind: "Report",
    type: "Report · Dangerous driving",
    reported: "5 hours ago",
    assigned: "Unassigned",
  },
  {
    id: "SR-1036",
    tripId: "TR-98231",
    name: "Victor Eze",
    initials: "VE",
    status: "In review",
    tone: "info",
    kind: "Report",
    type: "Report · Rider behaviour",
    reported: "6 hours ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1035",
    tripId: "TR-98219",
    name: "Ngozi Nwosu",
    initials: "NN",
    status: "Pending",
    tone: "warning",
    kind: "Report",
    type: "Report · Wrong car or driver",
    reported: "7 hours ago",
    assigned: "Unassigned",
  },
  {
    id: "SR-1034",
    tripId: "TR-98303",
    name: "Patience Ola",
    initials: "PO",
    status: "In review",
    tone: "info",
    kind: "Report",
    type: "Pickup area unsafe",
    reported: "9 hours ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1033",
    tripId: "TR-98190",
    name: "Tunde Bakare",
    initials: "TB",
    status: "Resolved",
    tone: "success",
    kind: "Report",
    type: "Report · Harassment",
    reported: "Yesterday",
    assigned: "Biobele O.",
  },
  {
    id: "SOS-0416",
    tripId: "TR-98174",
    name: "Fatima Bello",
    initials: "FB",
    status: "Resolved",
    tone: "success",
    kind: "SOS",
    type: "SOS · During trip",
    reported: "Yesterday",
    assigned: "Biobele O.",
  },
  {
    id: "FLG-0209",
    tripId: "TR-98152",
    name: "Grace Udo",
    initials: "GU",
    status: "Resolved",
    tone: "success",
    kind: "Flag",
    type: "Long stop · 22 min",
    reported: "Yesterday",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1032",
    tripId: "TR-98140",
    name: "Emeka Obi",
    initials: "EO",
    status: "Resolved",
    tone: "success",
    kind: "Report",
    type: "Report · Rider behaviour",
    reported: "Yesterday",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1031",
    tripId: "TR-98122",
    name: "Folake Ojo",
    initials: "FO",
    status: "Resolved",
    tone: "success",
    kind: "Report",
    type: "Report · Dangerous driving",
    reported: "2 days ago",
    assigned: "Biobele O.",
  },
  {
    id: "SR-1030",
    tripId: "TR-98101",
    name: "Yusuf Garba",
    initials: "YG",
    status: "Resolved",
    tone: "success",
    kind: "Report",
    type: "Report · Accident",
    reported: "2 days ago",
    assigned: "Biobele O.",
  },
];

const statusOptions = ["SOS live", "In review", "Pending", "Escalated", "Resolved"];
const typeOptions = ["SOS", "Report", "Flag"];
const assignedOptions = ["Biobele O.", "Unassigned"];
const cityOptions = ["Abuja", "Lagos"];

export default function Page() {
  const router = useRouter();
  const [cases, setCases] = React.useState(initial);
  const [tab, setTab] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [type, setType] = React.useState<string[]>([]);
  const [assigned, setAssigned] = React.useState<string[]>([]);
  const [city, setCity] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [selected, setSelected] = React.useState<SafetyCase | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const live = cases.filter((c) => c.status === "SOS live");
  const countKind = (k: SafetyCase["kind"]) => cases.filter((c) => c.kind === k).length;

  const tabs = [
    { key: "all", label: `All (${cases.length})` },
    { key: "SOS", label: `SOS (${countKind("SOS")})` },
    { key: "Report", label: `Reports (${countKind("Report")})` },
    { key: "Flag", label: `Flagged trips (${countKind("Flag")})` },
    {
      key: "Resolved",
      label: `Resolved (${cases.filter((c) => c.status === "Resolved").length})`,
    },
  ];

  const filtered = cases.filter((c) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || `${c.id} ${c.tripId} ${c.name}`.toLowerCase().includes(q);
    const matchesTab =
      tab === "all" || (tab === "Resolved" ? c.status === "Resolved" : c.kind === tab);
    const matchesStatus = status.length === 0 || status.includes(c.status);
    const matchesType = type.length === 0 || type.includes(c.kind);
    const matchesAssigned = assigned.length === 0 || assigned.includes(c.assigned);
    return matchesQuery && matchesTab && matchesStatus && matchesType && matchesAssigned;
  });

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function open(c: SafetyCase) {
    if (c.status === "SOS live") {
      router.push(`/safety/${c.id}`);
      return;
    }
    setSelected(c);
    setDrawerOpen(true);
  }

  function resolve(c: SafetyCase) {
    setCases((all) =>
      all.map((x) => (x.id === c.id ? { ...x, status: "Resolved", tone: "success" } : x)),
    );
  }

  function clearAll() {
    setQuery("");
    setStatus([]);
    setType([]);
    setAssigned([]);
    setCity([]);
    setTab("all");
    setPage(1);
  }

  function reset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Safety"
          subtitle="SOS alerts, safety reports and trips the system has flagged. Act on live cases first."
        />
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          <Download className="size-3.5" />
          Export
        </Button>
      </div>

      {live.length > 0 && (
        <div className="bg-destructive/10 border-destructive/30 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center">
          <ShieldAlert className="text-destructive size-5 shrink-0" />
          <div className="flex-1 text-[11px]">
            <p className="text-destructive font-semibold">
              {live.length} live SOS alert{live.length > 1 ? "s" : ""}
            </p>
            <p>
              {live[0].name} pressed SOS {live[0].reported} on trip {live[0].tripId}.
              {live.length > 1 &&
                ` ${live[1].name}'s alert is still ${live[1].assigned.toLowerCase()}.`}
            </p>
          </div>
          <Button
            type="button"
            onClick={() => open(live[0])}
            className="bg-destructive hover:bg-destructive/90 h-9 rounded-full text-xs text-white"
          >
            Open live case
          </Button>
        </div>
      )}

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
              placeholder="Search by case ID, trip ID or name"
              className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterSelect
              label="Status"
              options={statusOptions}
              value={status}
              onChange={reset(setStatus)}
            />
            <FilterSelect
              label="Type"
              options={typeOptions}
              value={type}
              onChange={reset(setType)}
            />
            <FilterSelect
              label="Assigned to"
              options={assignedOptions}
              value={assigned}
              onChange={reset(setAssigned)}
            />
            <FilterSelect label="City" options={cityOptions} value={city} onChange={setCity} />
          </div>
        </div>

        <SafetyTable rows={pageRows} query={query.trim()} onOpen={open} onClear={clearAll} />

        <PaginationBar
          total={filtered.length}
          page={safePage}
          pageSize={pageSize}
          noun="cases"
          onPageChange={setPage}
          onPageSizeChange={(s) => {
            setPageSize(s);
            setPage(1);
          }}
        />
      </div>

      <CaseDrawer
        item={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onResolve={resolve}
      />
    </div>
  );
}
