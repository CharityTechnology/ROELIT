"use client";

import * as React from "react";
import { Link2, MessageSquare, Phone, Share2, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Timeline", "Payment", "Safety"] as const;
export type Tab = (typeof tabs)[number];

const stats = [
  { label: "Ride mode", value: "Instant Match" },
  { label: "Vehicle", value: "Economy" },
  { label: "Distance", value: "18.4 km" },
  { label: "Payment", value: "Cash · ₦9,400" },
  { label: "Pickup PIN", value: "Verified" },
  { label: "Booked", value: "Today, 9:52 AM" },
];

const people = [
  { role: "Rider", initials: "BO", name: "Blessing Ola", sub: "4.8 ★ · 72 trips" },
  { role: "Driver", initials: "TB", name: "Tunde Bakare", sub: "Toyota Corolla · LAG 654 KJ" },
];

const timeline = [
  { time: "10:00 AM", text: "Pickup PIN confirmed & trip started" },
  { time: "10:04 AM", text: "Driver joined Airport Road" },
  {
    time: "10:14 AM",
    text: "Route deviation detected · 3.8 km off the planned route",
    alert: true,
  },
  { time: "10:16 AM", text: "Rider pressed SOS", alert: true },
  { time: "10:17 AM", text: "Safety called the rider · confirmed safe, traffic diversion" },
  { time: "10:23 AM", text: "Fare dispute opened from Help & Support" },
];

const fare = [
  { label: "Base fare", value: "₦1,500" },
  { label: "Distance · 18.4 km", value: "₦4,350" },
  { label: "Time · 43 min", value: "₦1,650" },
  { label: "Surge ×1.2", value: "₦1,500" },
  { label: "Booking fee", value: "₦400" },
];

const split = [
  { label: "Roelit commission (15%)", value: "₦1,410" },
  { label: "Driver earns", value: "₦7,990" },
  { label: "Paid with", value: "Cash" },
];

const tripSafety = [
  { icon: ShieldCheck, label: "Pickup PIN", value: "Verified · 9:58 AM" },
  { icon: Share2, label: "Ride shared with", value: "Ada Okoro" },
  { icon: Users, label: "Emergency contact", value: "Ada Okoro · Sister" },
];

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="border-border flex items-center justify-between border-b py-2 last:border-0">
      <span className={cn(!bold && "text-muted-foreground")}>{label}</span>
      <span className={cn("font-semibold", bold && "text-xs")}>{value}</span>
    </div>
  );
}

export function TripDetailPanel({
  initialTab = "Overview",
  onEscalate,
  onCallRider,
  onCallDriver,
  onChat,
  onShareLocation,
}: {
  initialTab?: Tab;
  onEscalate?: () => void;
  onCallRider?: () => void;
  onCallDriver?: () => void;
  onChat?: () => void;
  onShareLocation?: () => void;
}) {
  const [tab, setTab] = React.useState<Tab>(initialTab);

  return (
    <div className="bg-card rounded-2xl p-4 text-[11px] shadow-xl lg:max-h-[calc(100%-2rem)] lg:overflow-y-auto">
      <div className="bg-muted mb-4 grid grid-cols-4 gap-1 rounded-lg p-1">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "rounded-md py-1.5 text-[10px] font-medium",
              tab === t ? "bg-card shadow-sm" : "text-muted-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="font-semibold">Trip progress</span>
              <span className="font-semibold">62%</span>
            </div>
            <div className="bg-muted h-1.5 overflow-hidden rounded-full">
              <div className="bg-chart-1 h-full w-[62%] rounded-full" />
            </div>
            <p className="text-muted-foreground text-[10px]">Started 9:57 AM · 43 min active</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-muted-foreground text-[10px]">{s.label}</dt>
                <dd className="font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>

          {people.map((p) => (
            <div key={p.role} className="space-y-2">
              <p className="text-muted-foreground text-[10px]">{p.role}</p>
              <div className="flex items-center gap-2.5">
                <span className="bg-success/10 text-chart-1 dark:text-success flex size-8 items-center justify-center rounded-full text-[10px] font-semibold">
                  {p.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-muted-foreground truncate text-[10px]">{p.sub}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Message ${p.role}`}
                  className="border-border flex size-7 items-center justify-center rounded-full border"
                >
                  <MessageSquare className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Call ${p.role}`}
                  className="border-border flex size-7 items-center justify-center rounded-full border"
                >
                  <Phone className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Timeline" && (
        <ol className="space-y-4">
          {timeline.map((e) => (
            <li key={e.time} className="flex gap-3">
              <span
                className={cn(
                  "mt-1 size-1.5 shrink-0 rounded-full",
                  e.alert ? "bg-destructive" : "bg-chart-1",
                )}
              />
              <div className="flex-1">
                <p className="text-muted-foreground text-[10px]">{e.time}</p>
                <p className={cn(e.alert && "text-destructive")}>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {tab === "Payment" && (
        <div className="space-y-4">
          <div>
            <p className="mb-1 font-semibold">Fare breakdown</p>
            {fare.map((r) => (
              <Row key={r.label} {...r} />
            ))}
          </div>
          <div>
            <Row label="Rider pays" value="₦9,400" bold />
            {split.map((r) => (
              <Row key={r.label} {...r} />
            ))}
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="font-semibold">Refunds</p>
            <p className="text-muted-foreground">No refunds on this trip yet.</p>
          </div>
        </div>
      )}

      {tab === "Safety" && (
        <div className="space-y-4">
          <div className="bg-destructive/10 space-y-3 rounded-xl p-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">SOS alert</p>
              <span className="text-destructive flex items-center gap-1 text-[10px] font-semibold">
                <span className="bg-destructive size-1.5 rounded-full" /> SOS live
              </span>
            </div>
            <p>Blessing pressed SOS at 10:16 AM near the Airport Road exit.</p>

            <div className="bg-card flex items-center gap-2 rounded-lg p-2">
              <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-full text-[9px] font-semibold">
                BO
              </span>
              <div>
                <p className="text-[10px] font-semibold">Handled by you</p>
                <p className="text-muted-foreground text-[10px]">Biobele Owen · Super Admin</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Call rider", icon: Phone, onClick: onCallRider },
                { label: "Call driver", icon: Phone, onClick: onCallDriver },
                { label: "Chat with rider", icon: MessageSquare, onClick: onChat },
                { label: "Share live location", icon: Link2, onClick: onShareLocation },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={b.onClick}
                  className="bg-card flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[10px] font-medium"
                >
                  <b.icon className="size-3" />
                  {b.label}
                </button>
              ))}
            </div>

            <Button
              type="button"
              onClick={onEscalate}
              className="bg-destructive hover:bg-destructive/90 h-10 w-full rounded-full text-xs text-white"
            >
              Escalate to 112
            </Button>
            <p className="text-muted-foreground text-[10px]">
              Calls Nigeria&apos;s emergency line and shares the trip&apos;s live location, car and
              driver details.
            </p>
          </div>

          <div className="bg-muted space-y-1 rounded-xl p-3">
            <p className="mb-1 font-semibold">Trip safety</p>
            {tripSafety.map((s) => (
              <div key={s.label} className="flex items-center justify-between py-1.5">
                <span className="text-muted-foreground flex items-center gap-2">
                  <s.icon className="size-3.5" />
                  {s.label}
                </span>
                <span className="font-medium">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
