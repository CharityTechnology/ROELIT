"use client";

import { useParams, useRouter } from "next/navigation";
import { TripDetail } from "@/features/trips/components/trip-detail";

export function SafetyCaseView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  return (
    <TripDetail
      title={`${id} · Trip TR-98425`}
      subtitle="Blessing Okoro pressed SOS 2 min ago. Stay on this case until she's safe."
      badge={{ label: "SOS live", tone: "danger" }}
      breadcrumb={{ label: "Safety", href: "/safety", current: id }}
      initialTab="Safety"
      showMore={false}
      onResolve={() => router.push("/safety")}
    />
  );
}
