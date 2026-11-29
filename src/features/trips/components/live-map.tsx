"use client";

import { Car, Expand, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { TripPopup, type TripDetails } from "./trip-popup";

export type MapMarker = {
  id: string;
  x: number;
  y: number;
  alert?: boolean;
  tripId?: string;
};
export type MapRoute = { points: string; planned?: boolean };
export type MapLabel = { x: number; y: number; text: string; alert?: boolean };

export function LiveMap({
  markers,
  routes,
  labels,
  selectedId,
  onSelect,
  selectedTrip,
  onCall,
  onView,
}: {
  markers: MapMarker[];
  routes: MapRoute[];
  labels: MapLabel[];
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  selectedTrip?: TripDetails | null;
  onCall?: () => void;
  onView?: () => void;
}) {
  return (
    <div className="bg-card rounded-2xl p-3">
      <div className="bg-muted relative h-[420px] overflow-hidden rounded-xl lg:h-[480px]">
        <img
          src="/images/live-map.png"
          alt="Live trips map"
          className="absolute inset-0 size-full object-cover"
        />

        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {routes.map((r, i) => (
            <polyline
              key={i}
              points={r.points}
              fill="none"
              stroke={r.planned ? "#6B6D80" : "#167A3A"}
              strokeWidth={r.planned ? 1.5 : 2.5}
              strokeDasharray={r.planned ? "4 4" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {markers.map((m) => {
          const selected = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect?.(selected ? null : m.id)}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              aria-label={m.tripId ? `Trip ${m.tripId}` : "Trip"}
              className={cn(
                "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all",
                selected
                  ? "bg-chart-1 ring-chart-1/25 size-8 ring-8"
                  : m.alert
                    ? "bg-destructive ring-destructive/20 size-5 ring-4"
                    : "size-5 bg-[#1B1F38]",
              )}
            >
              <Car className={selected ? "size-4" : "size-3"} />
            </button>
          );
        })}

        {labels.map((l) => (
          <span
            key={l.text}
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
            className={cn(
              "pointer-events-none absolute -translate-y-1/2 rounded bg-white px-1.5 py-0.5 text-[9px] font-medium shadow",
              l.alert ? "text-destructive" : "text-[#2B2B2E]",
            )}
          >
            {l.text}
          </span>
        ))}

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {[Plus, Minus].map((Icon, i) => (
            <button
              key={i}
              type="button"
              aria-label={i === 0 ? "Zoom in" : "Zoom out"}
              className="flex size-7 items-center justify-center rounded-md bg-white text-[#2B2B2E] shadow"
            >
              <Icon className="size-3.5" />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Fullscreen"
          className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-md bg-white text-[#2B2B2E] shadow"
        >
          <Expand className="size-3.5" />
        </button>

        <div className="absolute bottom-3 left-3 space-y-1 rounded-md bg-white px-3 py-2 text-[10px] text-[#2B2B2E] shadow">
          <p className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-[#167A3A]" /> Actual route
          </p>
          <p className="flex items-center gap-2">
            <span className="w-5 border-t-2 border-dashed border-[#6B6D80]" /> Planned route
          </p>
        </div>

        {selectedTrip && (
          <TripPopup
            trip={selectedTrip}
            onClose={() => onSelect?.(null)}
            onCall={onCall}
            onView={onView}
          />
        )}
      </div>
    </div>
  );
}
