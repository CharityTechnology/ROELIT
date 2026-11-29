import { Suspense } from "react";
import { TripDetailView } from "@/features/trips/components/trip-detail-view";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <TripDetailView />
    </Suspense>
  );
}
