import { Suspense } from "react";
import { SafetyCaseView } from "@/features/safety/components/safety-case-view";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SafetyCaseView />
    </Suspense>
  );
}
