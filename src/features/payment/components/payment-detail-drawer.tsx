"use client";

import { Clock, Landmark, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActivityTimeline } from "@/components/shared-components/activity-timeline";
import { Callout } from "@/components/shared-components/callout";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { DriverPayment } from "../types";
import { firstName, formatDay, formatMoney, formatStamp, isFailed, toneFor } from "../utils";

export function PaymentDetailDrawer({
  open,
  onOpenChange,
  payment,
  onRetry,
  onRemind,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: DriverPayment | null;
  onRetry?: (id: string) => void;
  onRemind?: (id: string) => void;
}) {
  if (!payment) return null;

  const failed = isFailed(payment.status);
  const name = firstName(payment.driverName);

  const footer = failed ? (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={payment.reminded}
        onClick={() => onRemind?.(payment.id)}
        className="h-10 rounded-full text-xs"
      >
        {payment.reminded ? "Reminder sent" : `Remind ${name}`}
      </Button>
      <Button
        type="button"
        onClick={() => onRetry?.(payment.id)}
        className="h-10 rounded-full text-xs"
      >
        Retry payment
      </Button>
    </>
  ) : undefined;

  return (
    <DetailSheet
      open={open}
      onOpenChange={onOpenChange}
      title={`Payment ${payment.id}`}
      description="Payment details, bank account and history."
      footer={footer}
    >
      <DetailHeader
        name={payment.driverName}
        badge={<StatusBadge tone={toneFor(payment.status)}>{payment.status}</StatusBadge>}
        idText={`${payment.id} · ${payment.mode} payment`}
        copyValue={payment.id}
        copyLabel="Copy payment ID"
        subtitle={[`Driver · ${payment.driverId}`, payment.schedule].filter(Boolean).join(" · ")}
      />

      <div className="mb-4 space-y-1 px-1">
        <p className="text-muted-foreground text-[10px]">Amount</p>
        <p className="text-xl font-semibold">{formatMoney(payment.amount)}</p>
        {payment.fee > 0 && (
          <p className="text-muted-foreground text-[10px]">
            Cashout fee {formatMoney(payment.fee)} · Driver receives{" "}
            {formatMoney(payment.amount - payment.fee)}
          </p>
        )}
      </div>

      {payment.failureReason && (
        <div className="mb-2">
          <Callout tone="warning">{payment.failureReason}</Callout>
        </div>
      )}

      <CollapsibleSection title="Bank account">
        <DetailRow icon={Landmark} label="Bank" value={payment.bank} />
        <DetailRow
          icon={UserRound}
          label="Account"
          value={`•••• ${payment.accountLast4} · ${payment.accountName}`}
        />
        <DetailRow icon={Clock} label="Updated" value={formatDay(payment.bankUpdatedAt)} />
      </CollapsibleSection>

      <CollapsibleSection title="History">
        <ActivityTimeline
          items={payment.history.map((h) => ({
            id: h.id,
            text: h.text,
            time: formatStamp(h.time),
            tone: h.tone,
          }))}
        />
      </CollapsibleSection>
    </DetailSheet>
  );
}
