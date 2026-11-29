"use client";

import Link from "next/link";
import { Car, CircleHelp, CreditCard, LifeBuoy, Route, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/shared-components/callout";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Refund } from "../types";
import { formatMoney, formatStamp, toneFor } from "../utils";

export function RefundDrawer({
  open,
  onOpenChange,
  refund,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  refund: Refund | null;
}) {
  if (!refund) return null;

  const stamp = formatStamp(refund.processedAt);
  const verb = refund.status.toLowerCase() === "completed" ? "Refunded" : "Started";
  const summary = [refund.kind, refund.destination, refund.arrivalNote].filter(Boolean).join(" · ");

  const footer = (
    <Button asChild variant="outline" className="h-10 rounded-full text-xs">
      <Link href="/support">Open support request</Link>
    </Button>
  );

  return (
    <DetailSheet
      open={open}
      onOpenChange={onOpenChange}
      title={`Refund ${refund.id}`}
      description="Refund amount, who issued it and the trip it belongs to."
      footer={footer}
    >
      <DetailHeader
        name={refund.riderName}
        badge={<StatusBadge tone={toneFor(refund.status)}>{refund.status}</StatusBadge>}
        idText={`${refund.id} · Support request ${refund.requestId}`}
        copyValue={refund.id}
        copyLabel="Copy refund ID"
        subtitle={`Rider · ${verb} ${stamp.charAt(0).toLowerCase()}${stamp.slice(1)}`}
      />

      <div className="mb-4 space-y-1 px-1">
        <p className="text-muted-foreground text-[10px]">Refund amount</p>
        <p className="text-xl font-semibold">{formatMoney(refund.amount)}</p>
        <p className="text-muted-foreground text-[10px]">{summary}</p>
      </div>

      {refund.note && (
        <div className="mb-2">
          <Callout tone="info">{refund.note}</Callout>
        </div>
      )}

      <CollapsibleSection title="Request">
        <DetailRow icon={UserRound} label="Issued by" value={refund.issuedByDetail} />
        <DetailRow icon={CircleHelp} label="Reason" value={refund.reason} />
        <DetailRow icon={LifeBuoy} label="Support request" value={refund.requestId} />
      </CollapsibleSection>

      <CollapsibleSection title="Trip">
        <DetailRow icon={Route} label="Route" value={refund.route} />
        <DetailRow
          icon={Car}
          label="Driver"
          value={`${refund.driverName} · ${refund.vehiclePlate}`}
        />
        <DetailRow
          icon={CreditCard}
          label="Charged"
          value={`${formatMoney(refund.chargedAmount)} · ${refund.chargedWith}`}
        />
      </CollapsibleSection>
    </DetailSheet>
  );
}
