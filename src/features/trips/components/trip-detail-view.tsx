"use client";

import { useParams } from "next/navigation";
import { TripDetail } from "./trip-detail";

export function TripDetailView() {
  const { id } = useParams<{ id: string }>();

  return (
    <TripDetail
      title={`Trip ${id}`}
      badge={{ label: "Escalated", tone: "danger" }}
      breadcrumb={{ label: "All trips", href: "/trips/all", current: id }}
    />
  );
}
