"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";
import { cn } from "@/lib/utils";

export type AttentionTrip = {
  id: string;
  status: string;
  tone: StatusTone;
  route: string;
  note: string;
  progress: number;
};

export function NeedsAttention({ trips }: { trips: AttentionTrip[] }) {
  const scroller = React.useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    scroller.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">
          Needs attention{" "}
          <span className="text-muted-foreground text-[11px] font-normal">
            {trips.length} trips need a look
          </span>
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d as 1 | -1)}
              aria-label={d === -1 ? "Previous" : "Next"}
              className="bg-card flex size-7 items-center justify-center rounded-full"
            >
              {d === -1 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>

      <div ref={scroller} className="flex [scrollbar-width:none] gap-3 overflow-x-auto pb-1">
        {trips.map((t) => (
          <article
            key={t.id}
            className="bg-card w-72 shrink-0 space-y-2 rounded-xl p-4 lg:w-[calc(25%-9px)]"
          >
            <p className="flex items-center gap-2 text-[11px] font-semibold">
              {t.id}
              <StatusBadge tone={t.tone}>{t.status}</StatusBadge>
            </p>
            <p className="text-sm font-semibold">{t.route}</p>
            <p className="text-muted-foreground text-[11px]">{t.note}</p>
            <div className="bg-muted h-1 overflow-hidden rounded-full">
              <div
                style={{ width: `${t.progress}%` }}
                className={cn(
                  "h-full rounded-full",
                  t.tone === "danger" ? "bg-destructive" : "bg-warning",
                )}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
