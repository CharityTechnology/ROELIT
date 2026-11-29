"use client";

import * as React from "react";
import Link from "next/link";
import {
  Car,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldAlert,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { CopyId } from "@/components/shared-components/copy-id";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Rider, SuspendValues } from "../types";
import { formatJoined, formatNaira, getInitials, riderTone, tripTone } from "../utils";
import { SuspendRiderDialog } from "./suspend-rider-dialog";

export function RiderDrawer({
  open,
  onOpenChange,
  rider,
  onSuspend,
  onReinstate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rider: Rider | null;
  onSuspend?: (riderId: string, values: SuspendValues) => void;
  onReinstate?: (riderId: string) => void;
}) {
  const [suspendOpen, setSuspendOpen] = React.useState(false);

  if (!rider) return null;

  const suspended = rider.status === "Suspended";

  const stats = [
    { label: "Trips taken", value: String(rider.trips) },
    { label: "Rating", value: rider.rating },
    { label: "Total spent", value: formatNaira(rider.totalSpent) },
    { label: "Cancellations", value: rider.cancellationRate },
  ];

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="gap-0 rounded-3xl p-0 data-[side=right]:top-3 data-[side=right]:right-3 data-[side=right]:bottom-3 data-[side=right]:h-auto data-[side=right]:w-full data-[side=right]:sm:max-w-[520px]"
        >
          <SheetTitle className="sr-only">{rider.name}</SheetTitle>
          <SheetDescription className="sr-only">
            Rider details, recent trips and account actions.
          </SheetDescription>

          <div className="flex-1 overflow-y-auto px-6 pb-4">
            <div className="flex justify-end pt-4">
              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="border-border flex size-9 items-center justify-center rounded-full border"
                >
                  <X className="size-4" />
                </button>
              </SheetClose>
            </div>

            <div className="bg-muted mt-1 mb-4 flex items-center gap-4 rounded-2xl p-4">
              <span className="bg-success/10 text-chart-1 dark:text-success flex size-14 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                {getInitials(rider.name)}
              </span>
              <div className="space-y-1">
                <CopyId value={rider.riderId} label="Copy rider ID" />
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {rider.name}
                  <StatusBadge tone={riderTone[rider.status]}>{rider.status}</StatusBadge>
                </p>
                <p className="text-muted-foreground text-[10px]">
                  Joined {formatJoined(rider.joinedAt)} · {rider.location}
                </p>
              </div>
            </div>

            <dl className="mb-2 grid grid-cols-4 gap-3 px-1 pb-2">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-muted-foreground text-[10px]">{s.label}</dt>
                  <dd className="text-xs font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>

            <CollapsibleSection title="Personal information">
              <DetailRow icon={Phone} label="Phone number" value={rider.phone} />
              <DetailRow icon={Mail} label="Email address" value={rider.email} />
              <DetailRow icon={MapPin} label="Location" value={rider.location} />
              <DetailRow icon={CreditCard} label="Payment method" value={rider.paymentMethod} />
              <DetailRow icon={Users} label="Communities" value={rider.communities.join(", ")} />
            </CollapsibleSection>

            <section className="border-border border-t py-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">Recent trips</h3>
                <Link href="/trips/all" className="text-[10px] font-semibold underline">
                  View all
                </Link>
              </div>
              <ul className="mt-2">
                {rider.recentTrips.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/trips/${t.id}`}
                      className="hover:bg-muted flex items-center gap-3 rounded-xl px-1 py-3"
                    >
                      <Car className="text-muted-foreground size-4 shrink-0" />
                      <div className="min-w-0 flex-1 text-[11px]">
                        <p className="font-medium">{t.route}</p>
                        <p className="text-muted-foreground truncate text-[10px]">{t.meta}</p>
                      </div>
                      <StatusBadge tone={tripTone[t.status]}>{t.status}</StatusBadge>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <CollapsibleSection title="Safety & support">
              <DetailRow
                icon={Ticket}
                label="Open support tickets"
                value={rider.openTickets === 0 ? "None" : String(rider.openTickets)}
              />
              <DetailRow
                icon={ShieldAlert}
                label="Safety reports"
                value={
                  rider.safetyReports === 0
                    ? "None in the last 90 days"
                    : `${rider.safetyReports} in the last 90 days`
                }
              />
              <DetailRow icon={Clock} label="Last active" value={rider.lastActive} />
            </CollapsibleSection>
          </div>

          <div className="border-border grid grid-cols-2 gap-3 border-t px-6 py-4">
            {suspended ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => onReinstate?.(rider.id)}
                className="h-10 rounded-full text-xs"
              >
                Reinstate rider
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => setSuspendOpen(true)}
                className="border-destructive text-destructive hover:text-destructive h-10 rounded-full text-xs"
              >
                Suspend rider
              </Button>
            )}
            <Button type="button" variant="outline" className="h-10 rounded-full text-xs">
              <MessageSquare className="size-3.5" />
              Message rider
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <SuspendRiderDialog
        open={suspendOpen}
        onOpenChange={setSuspendOpen}
        rider={rider}
        onConfirm={(values) => onSuspend?.(rider.id, values)}
      />
    </>
  );
}
