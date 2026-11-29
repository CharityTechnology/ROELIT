"use client";

import {
  Building2,
  Clock,
  CreditCard,
  DoorOpen,
  Mail,
  MapPinned,
  MessageSquare,
  Phone,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatStrip } from "@/components/shared-components/stat-strip";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Community } from "../types";
import { formatDay, toneFor } from "../utils";

export function CommunityDetailDrawer({
  open,
  onOpenChange,
  community,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community: Community | null;
}) {
  if (!community) return null;

  const footer = (
    <>
      <Button
        type="button"
        variant="outline"
        className="border-destructive text-destructive hover:text-destructive h-10 rounded-full text-xs"
      >
        Suspend community
      </Button>
      <Button type="button" variant="outline" className="h-10 rounded-full text-xs">
        <MessageSquare className="size-3.5" />
        Message admin
      </Button>
    </>
  );

  return (
    <DetailSheet
      open={open}
      onOpenChange={onOpenChange}
      title={community.name}
      description="Community members, admin and how it works."
      footer={footer}
    >
      <DetailHeader
        name={community.name}
        badge={<StatusBadge tone={toneFor(community.status)}>{community.status}</StatusBadge>}
        idText={`${community.id} · ${community.type}`}
        copyValue={community.id}
        copyLabel="Copy community ID"
        subtitle={[
          community.verifiedAt ? `Verified ${formatDay(community.verifiedAt)}` : null,
          community.joiningMode,
        ]
          .filter(Boolean)
          .join(" · ")}
      />

      <StatStrip
        items={[
          { label: "Members", value: community.members.toLocaleString("en-US") },
          { label: "Drivers", value: community.drivers.toLocaleString("en-US") },
          { label: "Riders", value: community.riders.toLocaleString("en-US") },
          { label: "Rides this month", value: community.ridesThisMonth.toLocaleString("en-US") },
        ]}
      />

      <CollapsibleSection title="Community admin">
        <DetailRow
          icon={UserRound}
          label="Admin"
          value={`${community.adminName} · ${community.adminRole}`}
        />
        <DetailRow icon={Phone} label="Phone" value={community.adminPhone} />
        <DetailRow icon={Mail} label="Email" value={community.adminEmail} />
      </CollapsibleSection>

      <CollapsibleSection title="Membership">
        <DetailRow icon={Users} label="Who can join" value={community.whoCanJoin} />
        <DetailRow icon={DoorOpen} label="Joining" value={community.joining} />
        <DetailRow
          icon={Clock}
          label="Pending requests"
          value={community.pendingRequests === 0 ? "None" : String(community.pendingRequests)}
        />
      </CollapsibleSection>

      <CollapsibleSection title="Organisation">
        <DetailRow icon={Building2} label="Name" value={community.organisationName} />
        <DetailRow icon={MapPinned} label="Service area" value={community.serviceArea} />
        <DetailRow icon={CreditCard} label="Payment" value={community.payment} />
      </CollapsibleSection>
    </DetailSheet>
  );
}
