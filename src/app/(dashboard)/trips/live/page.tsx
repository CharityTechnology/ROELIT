"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared-components/page-header";
import { LiveStats, type LiveStat } from "@/features/trips/components/live-stats";
import {
  TripToolbar,
  type TripFilter,
  type TripSearchItem,
} from "@/features/trips/components/trip-toolbar";
import {
  LiveMap,
  type MapLabel,
  type MapMarker,
  type MapRoute,
} from "@/features/trips/components/live-map";
import { NeedsAttention, type AttentionTrip } from "@/features/trips/components/needs-attention";
import type { TripDetails } from "@/features/trips/components/trip-popup";

const stats: LiveStat[] = [
  { label: "Active trips", value: "1,248", change: "+8.9%", period: "vs yesterday" },
  { label: "Drivers online", value: "3,912", change: "+6.1%", period: "vs yesterday" },
  { label: "Avg pickup time", value: "4 min 12 s", change: "-2min", period: "vs yesterday" },
  { label: "Alerts", value: "5", change: "+2", period: "vs yesterday", good: false },
];

const searchItems: TripSearchItem[] = [
  {
    id: "TR-98431",
    status: "Live",
    tone: "success",
    route: "Yaba → Victoria Island",
    person: "Amina Okafor",
  },
  {
    id: "TR-98430",
    status: "Pending",
    tone: "warning",
    route: "Wuse 2 → Maitama",
    person: "Chinedu Eze",
  },
  {
    id: "TR-98425",
    status: "Escalated",
    tone: "danger",
    route: "Garki → Airport Road",
    person: "Blessing Ola",
  },
];

const markers: MapMarker[] = [
  { id: "a", x: 12, y: 26 },
  { id: "b", x: 26, y: 37 },
  { id: "c", x: 28, y: 72, tripId: "TR-98431" },
  { id: "z", x: 38, y: 50, alert: true },
  { id: "d", x: 50, y: 37 },
  { id: "e", x: 40, y: 53 },
  { id: "f", x: 50, y: 70 },
  { id: "g", x: 64, y: 78 },
  { id: "h", x: 22, y: 63 },
];

const routes: MapRoute[] = [
  { points: "28,72 38,62 46,52 54,40 61,33 70,28" },
  { points: "28,72 36,64 44,56 52,44 60,34 70,28", planned: true },
];

const labels: MapLabel[] = [
  { x: 71, y: 28, text: "Drop-off · Victoria Island" },
  { x: 25, y: 73, text: "Pickup · Yaba" },
  { x: 40, y: 48, text: "TR-98425 · 3.8 km off route", alert: true },
];

const attention: AttentionTrip[] = [
  {
    id: "TR-98425",
    status: "Escalated",
    tone: "danger",
    route: "Garki → Airport Road",
    note: "3.8 km off the planned route",
    progress: 35,
  },
  {
    id: "TR-98418",
    status: "Escalated",
    tone: "danger",
    route: "Lugbe → Area 1",
    note: "SOS pressed by rider · 2 min ago",
    progress: 55,
  },
  {
    id: "TR-98409",
    status: "Pending",
    tone: "warning",
    route: "Gwarinpa → Wuse 2",
    note: "Rider waiting 12 min at pickup",
    progress: 80,
  },
  {
    id: "TR-98402",
    status: "Pending",
    tone: "warning",
    route: "Asokoro → Garki",
    note: "Driver stopped for 6 min",
    progress: 45,
  },
  {
    id: "TR-98399",
    status: "Pending",
    tone: "warning",
    route: "Jabi → Gwagwa",
    note: "Driver not moving for 4 min",
    progress: 25,
  },
];

const tripDetails: Record<string, TripDetails> = {
  c: {
    id: "TR-98431",
    status: "Live",
    tone: "success",
    route: "Yaba → Victoria Island",
    rider: "Amina Okafor",
    driver: "Ibrahim Yusuf · Toyota Corolla · ABJ 482 FK",
    progress: "8 min to drop-off · 6.4 km left",
    fare: "₦4,200 · Card",
  },
};

export default function Page() {
  const [filter, setFilter] = React.useState<TripFilter>("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");

  const selectedTrip = selectedId ? (tripDetails[selectedId] ?? null) : null;

  function handleSelect(id: string | null) {
    setSelectedId(id);
    setQuery(id && tripDetails[id] ? tripDetails[id].id : "");
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Live trips" subtitle="See every trip happening on Roelit right now." />
      <LiveStats stats={stats} />
      <TripToolbar
        filter={filter}
        onFilterChange={setFilter}
        attentionCount={attention.length}
        items={searchItems}
        query={query}
        onQueryChange={setQuery}
      />
      <LiveMap
        markers={markers}
        routes={routes}
        labels={labels}
        selectedId={selectedId}
        onSelect={handleSelect}
        selectedTrip={selectedTrip}
      />
      <NeedsAttention trips={attention} />
    </div>
  );
}
