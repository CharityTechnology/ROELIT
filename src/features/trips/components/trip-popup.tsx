import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";

export type TripDetails = {
  id: string;
  status: string;
  tone: StatusTone;
  route: string;
  rider: string;
  driver: string;
  progress: string;
  fare: string;
};

export function TripPopup({
  trip,
  onClose,
  onCall,
  onView,
}: {
  trip: TripDetails;
  onClose: () => void;
  onCall?: () => void;
  onView?: () => void;
}) {
  const rows = [
    { label: "Rider", value: trip.rider },
    { label: "Driver", value: trip.driver },
    { label: "Progress", value: trip.progress },
    { label: "Fare", value: trip.fare },
  ];

  return (
    <div className="bg-card absolute right-3 bottom-3 left-3 z-10 space-y-3 rounded-2xl p-4 shadow-xl sm:top-[52%] sm:right-auto sm:bottom-auto sm:left-[34%] sm:w-64">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[11px] font-semibold">
          {trip.id}
          <StatusBadge tone={trip.tone}>{trip.status}</StatusBadge>
        </p>
        <button type="button" onClick={onClose} aria-label="Close">
          <X className="size-4" />
        </button>
      </div>

      <p className="text-sm font-semibold">{trip.route}</p>

      <dl className="space-y-2 text-[11px]">
        {rows.map((r) => (
          <div key={r.label} className="flex gap-4">
            <dt className="text-muted-foreground w-14 shrink-0">{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCall}
          className="h-8 rounded-full text-[11px]"
        >
          Call driver
        </Button>
        <Button type="button" onClick={onView} className="h-8 rounded-full text-[11px]">
          View trip
        </Button>
      </div>
    </div>
  );
}
