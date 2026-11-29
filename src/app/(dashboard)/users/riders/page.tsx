"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { useRiders } from "@/features/riders/hooks/use-riders";
import { cityOptions, communityOptions, riders as mockRiders } from "@/features/riders/mock-data";
import type { RiderStatus } from "@/features/riders/types";
import { cityOf, daysSince, joinedWindows } from "@/features/riders/utils";
import { RiderDrawer } from "@/features/riders/components/rider-drawer";
import { RidersTable } from "@/features/riders/components/riders-table";
import { RidersToolbar, type RiderTab } from "@/features/riders/components/rider-toolbar";

const statusOptions: RiderStatus[] = ["Active", "Suspended"];

export default function Page() {
  const { riders, suspend, reinstate } = useRiders(mockRiders);

  const [tab, setTab] = React.useState<RiderTab>("All");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [community, setCommunity] = React.useState<string[]>([]);
  const [joined, setJoined] = React.useState<string[]>([]);
  const [city, setCity] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const selected = riders.find((r) => r.id === selectedId) ?? null;

  const counts: Record<RiderTab, number> = {
    All: riders.length,
    Active: riders.filter((r) => r.status === "Active").length,
    Suspended: riders.filter((r) => r.status === "Suspended").length,
  };

  const q = query.trim().toLowerCase();
  const maxDays = joined.length ? Math.max(...joined.map((j) => joinedWindows[j])) : null;

  const filtered = riders.filter((r) => {
    const matchesQuery = !q || `${r.name} ${r.phone} ${r.riderId}`.toLowerCase().includes(q);
    const matchesTab = tab === "All" || r.status === tab;
    const matchesStatus = status.length === 0 || status.includes(r.status);
    const matchesCommunity =
      community.length === 0 || r.communities.some((c) => community.includes(c));
    const matchesJoined = maxDays === null || daysSince(r.joinedAt) <= maxDays;
    const matchesCity = city.length === 0 || city.includes(cityOf(r));
    return (
      matchesQuery &&
      matchesTab &&
      matchesStatus &&
      matchesCommunity &&
      matchesJoined &&
      matchesCity
    );
  });

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  function clearAll() {
    setQuery("");
    setStatus([]);
    setCommunity([]);
    setJoined([]);
    setCity([]);
    setTab("All");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Riders"
          subtitle="Everyone who rides with Roelit. Find a rider, check their activity and manage their access."
        />
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          <Download className="size-3.5" />
          Export
        </Button>
      </div>

      <div className="bg-card overflow-hidden rounded-2xl">
        <RidersToolbar
          tab={tab}
          onTabChange={withReset(setTab)}
          counts={counts}
          query={query}
          onQueryChange={withReset(setQuery)}
          filters={[
            {
              label: "Status",
              options: statusOptions,
              value: status,
              onChange: withReset(setStatus),
            },
            {
              label: "Community",
              options: communityOptions,
              value: community,
              onChange: withReset(setCommunity),
            },
            {
              label: "Joined",
              options: Object.keys(joinedWindows),
              value: joined,
              onChange: withReset(setJoined),
              emptyLabel: "Any time",
            },
            { label: "City", options: cityOptions, value: city, onChange: withReset(setCity) },
          ]}
        />

        <RidersTable
          rows={pageRows}
          query={query.trim()}
          onClear={clearAll}
          onView={(r) => {
            setSelectedId(r.id);
            setDrawerOpen(true);
          }}
        />

        <PaginationBar
          total={filtered.length}
          page={safePage}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(s) => {
            setPageSize(s);
            setPage(1);
          }}
          pageSizeOptions={[10, 20, 50]}
          noun="riders"
        />
      </div>

      <RiderDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        rider={selected}
        onSuspend={suspend}
        onReinstate={reinstate}
      />
    </div>
  );
}
