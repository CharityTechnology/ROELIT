"use client";

import * as React from "react";
import {
  Car,
  ChevronDown,
  CircleDollarSign,
  Clock,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  Phone,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { StatusBadge } from "@/components/shared-components/status-badge";
import { cn } from "@/lib/utils";
import { ActionDialog } from "./action-dialog";
import type { SafetyCase } from "./safety-table";

function Section({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(true);
  return (
    <section className="border-border border-t px-5 py-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-[11px] font-semibold"
      >
        {title}
        <span className="text-muted-foreground flex items-center gap-2 font-normal">
          {aside}
          <ChevronDown className={cn("size-3.5 transition-transform", !open && "-rotate-90")} />
        </span>
      </button>
      {open && <div className="mt-3 space-y-3 text-[11px]">{children}</div>}
    </section>
  );
}

function Line({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground flex items-center gap-2">
        {Icon && <Icon className="size-3.5" />}
        {label}
      </span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

function ContactButtons() {
  return (
    <span className="ml-2 inline-flex gap-1.5 align-middle">
      <MessageSquare className="text-muted-foreground size-3" />
      <Phone className="text-muted-foreground size-3" />
    </span>
  );
}

export function CaseDrawer({
  item,
  open,
  onOpenChange,
  onResolve,
  onSuspend,
}: {
  item: SafetyCase | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onResolve?: (c: SafetyCase) => void;
  onSuspend?: (c: SafetyCase) => void;
}) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md">
          {item && (
            <>
              <div className="p-5 pb-4">
                <div className="bg-muted flex items-center gap-3 rounded-xl p-3">
                  <span className="bg-success/10 text-chart-1 dark:text-success flex size-9 items-center justify-center rounded-full text-[11px] font-semibold">
                    {item.initials}
                  </span>
                  <div className="space-y-0.5">
                    <SheetDescription className="text-[10px]">
                      {item.id} · {item.tripId}
                    </SheetDescription>
                    <SheetTitle className="flex items-center gap-2 text-sm">
                      {item.type.split(" · ").pop()}
                      <StatusBadge tone={item.tone}>{item.status}</StatusBadge>
                    </SheetTitle>
                    <p className="text-muted-foreground text-[10px]">
                      Reported by {item.name} · {item.reported}
                    </p>
                  </div>
                </div>
              </div>

              <Section title="What happened">
                <Line icon={Tag} label="Category" value={item.type} />
                <Line icon={Clock} label="When" value="Today, 8:42 AM · during the trip" />
                <div>
                  <p className="text-muted-foreground mb-1 text-[10px]">
                    Rider&apos;s direct comment:
                  </p>
                  <p>
                    “The driver was doing about 120 on the Third Mainland Bridge and kept using his
                    phone. I asked him twice to slow down and he laughed. I felt very unsafe until
                    we got off the bridge.”
                  </p>
                </div>
              </Section>

              <Section title="People involved">
                <Line
                  label="Reported by"
                  value={
                    <>
                      {item.name} (Rider)
                      <ContactButtons />
                    </>
                  }
                />
                <Line
                  label="About"
                  value={
                    <>
                      Ibrahim Yusuf (Driver)
                      <ContactButtons />
                    </>
                  }
                />
                <Line label="Earlier reports about him" value="None in the last 90 days" />
              </Section>

              <Section title="Evidence" aside="2 files">
                {[
                  { name: "IMG_2041.jpg", note: "Photo · Speedometer reading · 2.1 MB" },
                  { name: "IMG_2042.jpg", note: "Photo · Driver on his phone · 1.8 MB" },
                ].map((f) => (
                  <div key={f.name} className="flex items-center gap-3">
                    <ImageIcon className="text-muted-foreground size-4" />
                    <div>
                      <p className="font-medium">{f.name}</p>
                      <p className="text-muted-foreground text-[10px]">{f.note}</p>
                    </div>
                  </div>
                ))}
              </Section>

              <Section title="Trip">
                <Line icon={MapPin} label="Route" value="Lekki Phase 1 → Ikeja GRA" />
                <Line icon={CircleDollarSign} label="Fare" value="₦4,850 · Card" />
                <Line icon={Car} label="Car" value="Toyota Corolla · LSD 504 KJ" />
              </Section>

              <div className="border-border mt-auto grid grid-cols-2 gap-3 border-t p-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onSuspend?.(item)}
                  className="border-destructive text-destructive hover:text-destructive h-10 rounded-full text-xs"
                >
                  Suspend driver
                </Button>
                <Button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="h-10 rounded-full text-xs"
                >
                  Resolve case
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {item && (
        <ActionDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title={`Resolve ${item.id}?`}
          description="Record what happened. This closes the case and is saved to the trip and both profiles."
          fields={[
            {
              name: "outcome",
              label: "Outcome",
              defaultValue: "Rider is safe · driver took a detour for roadworks",
            },
            {
              name: "notes",
              label: "Notes",
              defaultValue: "Spoke to Blessing at 10:24 AM. She reached Airport Road safely.",
            },
          ]}
          confirmLabel="Resolve"
          tone="primary"
          onConfirm={() => {
            onResolve?.(item);
            onOpenChange(false);
          }}
        />
      )}
    </>
  );
}
