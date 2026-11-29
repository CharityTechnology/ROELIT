"use client";

import Link from "next/link";
import { Bell, Smartphone, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActivityTimeline } from "@/components/shared-components/activity-timeline";
import { Callout } from "@/components/shared-components/callout";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { DriverBalance } from "../types";
import { formatMoney, formatShortDay, formatStamp, plural } from "../utils";

export function BalanceDrawer({
  open,
  onOpenChange,
  balance,
  onSendReminder,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  balance: DriverBalance | null;
  onSendReminder?: (driverId: string) => void;
}) {
  if (!balance) return null;

  const reminded =
    balance.lastReminder && formatStamp(balance.lastReminder.time).startsWith("Today");

  const footer = (
    <>
      <Button asChild variant="outline" className="h-10 rounded-full text-xs">
        <Link href="/users/drivers">View driver profile</Link>
      </Button>
      <Button
        type="button"
        onClick={() => onSendReminder?.(balance.driverId)}
        className="h-10 rounded-full text-xs"
      >
        Send reminder
      </Button>
    </>
  );

  return (
    <DetailSheet
      open={open}
      onOpenChange={onOpenChange}
      title={`${balance.name} commission balance`}
      description="Commission owed, how it is being paid back and recent activity."
      footer={footer}
    >
      <DetailHeader
        name={balance.name}
        badge={balance.cashPaused ? <StatusBadge tone="danger">Cash paused</StatusBadge> : null}
        idText={balance.cashPaused ? `${balance.driverId} · Cash trips paused` : balance.driverId}
        copyValue={balance.driverId}
        copyLabel="Copy driver ID"
        subtitle={`Driver · Owing for ${plural(balance.owingDays, "day")}`}
      />

      <div className="mb-4 space-y-1 px-1">
        <p className="text-muted-foreground text-[10px]">Owed to Roelit</p>
        <p className="text-xl font-semibold">{formatMoney(balance.amountOwed)}</p>
        <p className="text-muted-foreground text-[10px]">
          From {plural(balance.cashTrips, "cash trip")} since {formatShortDay(balance.firstTripAt)}
        </p>
      </div>

      {balance.note && (
        <div className="mb-2">
          <Callout tone="warning">{balance.note}</Callout>
        </div>
      )}

      <CollapsibleSection title="How it’s being paid back">
        <DetailRow
          icon={Wallet}
          label="Taken from earnings"
          value={`${formatMoney(balance.fromEarnings)} taken so far`}
        />
        <DetailRow
          icon={Smartphone}
          label="Paid in the app"
          value={`${formatMoney(balance.paidInApp)} so far`}
        />
        <DetailRow
          icon={Bell}
          label="Last reminder"
          value={
            balance.lastReminder
              ? `${formatStamp(balance.lastReminder.time)} · ${balance.lastReminder.channel}`
              : "None yet"
          }
        />
      </CollapsibleSection>

      <CollapsibleSection title="Recent activity">
        <ActivityTimeline
          items={balance.activity.map((a) => ({
            id: a.id,
            text: a.text,
            time: formatStamp(a.time),
          }))}
        />
      </CollapsibleSection>

      {reminded && <span className="sr-only">Reminder sent today</span>}
    </DetailSheet>
  );
}
