"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge, type StatusTone } from "@/components/shared-components/status-badge";
import { TripDetailPanel, type Tab } from "./trip-detail-panel";

const contactItems = ["Call rider", "Message rider", "Call driver", "Message driver"];
const moreItems = ["Escalate trip", "Refund fare", "End trip", "Report an issue"];

const bottom = [
  { label: "From", value: "12 Ahmadu Bello Way" },
  { label: "To", value: "Airport Road" },
  { label: "Now", value: "Airport Road exit" },
  { label: "Distance left", value: "6.2 km" },
  { label: "ETA", value: "10:44 AM" },
];

function Menu({ label, items }: { label: string; items: string[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          {label}
          <ChevronDown className="size-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 rounded-xl p-1">
        {items.map((i) => (
          <DropdownMenuItem key={i} className="rounded-lg px-2 py-2 text-xs">
            {i}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function TripDetail({
  title,
  subtitle = "Here's everything happening on this trip right now.",
  badge,
  breadcrumb,
  initialTab = "Overview",
  showMore = true,
  onResolve,
  onEscalate,
}: {
  title: string;
  subtitle?: string;
  badge: { label: string; tone: StatusTone };
  breadcrumb: { label: string; href: string; current: string };
  initialTab?: Tab;
  showMore?: boolean;
  onResolve?: () => void;
  onEscalate?: () => void;
}) {
  return (
    <div className="space-y-4">
      <nav className="text-[10px]">
        <Link href={breadcrumb.href} className="font-semibold underline">
          {breadcrumb.label}
        </Link>
        <span className="text-muted-foreground"> / {breadcrumb.current}</span>
      </nav>

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="flex flex-wrap items-center gap-3 text-2xl font-semibold tracking-tight">
            {title}
            <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge>
          </h1>
          <p className="text-muted-foreground text-xs">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <Menu label="Contact" items={contactItems} />
          {showMore && <Menu label="More" items={moreItems} />}
          {onResolve && (
            <Button type="button" onClick={onResolve} className="h-8 rounded-lg text-[11px]">
              Resolve case
            </Button>
          )}
        </div>
      </div>

      <div className="relative lg:h-[600px]">
        <div className="bg-muted relative h-[300px] overflow-hidden rounded-2xl lg:absolute lg:inset-0 lg:h-full">
          <img
            src="/images/live-map.png"
            alt="Trip route map"
            className="absolute inset-0 size-full object-cover"
          />
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <polyline
              points="45,92 55,78 63,64 68,52"
              fill="none"
              stroke="#167A3A"
              strokeWidth={3}
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="68,52 76,42 82,35"
              fill="none"
              stroke="#6B6D80"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <span
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B1F38]"
            style={{ left: "45%", top: "92%" }}
          />
          <span
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B1F38]"
            style={{ left: "82%", top: "35%" }}
          />
          <span
            className="bg-destructive ring-destructive/20 absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4"
            style={{ left: "68%", top: "52%" }}
          />

          <span
            className="absolute -translate-y-1/2 rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-[#2B2B2E] shadow"
            style={{ left: "46%", top: "92%" }}
          >
            Pickup · Garki
          </span>
          <span
            className="absolute -translate-y-1/2 rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-[#2B2B2E] shadow"
            style={{ left: "70%", top: "35%" }}
          >
            Drop-off · Airport Road
          </span>
          <span
            className="text-destructive absolute -translate-y-1/2 rounded bg-white px-1.5 py-0.5 text-[9px] font-medium shadow"
            style={{ left: "71%", top: "52%" }}
          >
            3.8 km off the planned route
          </span>
        </div>

        <div className="mt-4 lg:absolute lg:top-4 lg:left-4 lg:mt-0 lg:w-80">
          <TripDetailPanel initialTab={initialTab} onEscalate={onEscalate} />
        </div>

        <div className="bg-card mt-4 grid grid-cols-2 gap-4 rounded-2xl p-4 text-[11px] shadow-xl lg:absolute lg:right-4 lg:bottom-4 lg:left-[22rem] lg:mt-0 lg:grid-cols-5">
          {bottom.map((b) => (
            <div key={b.label}>
              <p className="text-muted-foreground text-[10px]">{b.label}</p>
              <p className="font-semibold">{b.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
