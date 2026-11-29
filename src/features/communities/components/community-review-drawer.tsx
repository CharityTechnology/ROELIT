"use client";

import * as React from "react";
import {
  BadgeCheck,
  Briefcase,
  Building2,
  CreditCard,
  DoorOpen,
  FileText,
  Mail,
  MapPin,
  MapPinned,
  Phone,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/shared-components/callout";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Community, DeclineValues } from "../types";
import { isPending, timeAgo, toneFor } from "../utils";
import { DeclineCommunityDialog } from "./decline-community-dialog";
import { VerifyCommunityDialog } from "./verify-community-dialog";

type ActiveDialog = "verify" | "decline" | null;

export function CommunityReviewDrawer({
  open,
  onOpenChange,
  community,
  onVerify,
  onDecline,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community: Community | null;
  onVerify?: (id: string) => void;
  onDecline?: (id: string, values: DeclineValues) => void;
}) {
  const [dialog, setDialog] = React.useState<ActiveDialog>(null);

  if (!community) return null;

  const pending = isPending(community.status);

  function closeDialog(next: boolean) {
    if (!next) setDialog(null);
  }

  const footer = pending ? (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setDialog("decline")}
        className="border-destructive text-destructive hover:text-destructive h-10 rounded-full text-xs"
      >
        Decline
      </Button>
      <Button
        type="button"
        onClick={() => setDialog("verify")}
        className="h-10 rounded-full text-xs"
      >
        Verify community
      </Button>
    </>
  ) : undefined;

  return (
    <>
      <DetailSheet
        open={open}
        onOpenChange={onOpenChange}
        title={`Review ${community.name}`}
        description="Organisation details, documents and how the community will work."
        footer={footer}
      >
        <DetailHeader
          name={community.name}
          badge={<StatusBadge tone={toneFor(community.status)}>{community.status}</StatusBadge>}
          idText={`${community.id} · ${community.type}`}
          copyValue={community.id}
          copyLabel="Copy community ID"
          subtitle={`Submitted ${timeAgo(community.submittedAt).toLowerCase()} by ${community.adminName} (community admin)`}
        />

        {community.declineReason && (
          <div className="mb-2">
            <Callout tone="danger">
              Declined: {community.declineReason}.
              {community.declineFeedback ? ` ${community.declineFeedback}` : ""}
            </Callout>
          </div>
        )}

        <CollapsibleSection title="Organisation">
          <DetailRow icon={Building2} label="Name" value={community.organisationName} />
          <DetailRow icon={MapPin} label="Address" value={community.address} />
          <DetailRow icon={Mail} label="Official email" value={community.officialEmail} />
          <DetailRow icon={Phone} label="Official phone" value={community.officialPhone} />
        </CollapsibleSection>

        <CollapsibleSection title="Authorised representative">
          <DetailRow icon={UserRound} label="Name" value={community.repName} />
          <DetailRow icon={Briefcase} label="Role" value={community.repRole} />
          <DetailRow
            icon={BadgeCheck}
            label="Community admin on Roelit"
            value={`${community.adminName} · ${community.adminRole}`}
          />
        </CollapsibleSection>

        <CollapsibleSection title="Documents">
          <ul>
            {community.documents.map((d) => (
              <li key={d.id} className="flex items-center gap-3 py-3">
                <FileText className="text-muted-foreground size-4 shrink-0" />
                <div className="min-w-0 flex-1 text-[11px]">
                  <p className="font-medium">{d.name}</p>
                  <p className="text-muted-foreground truncate text-[10px]">
                    {d.fileName} · {d.size}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        <CollapsibleSection title="How the community will work">
          <DetailRow icon={MapPinned} label="Service area" value={community.serviceArea} />
          <DetailRow icon={Users} label="Who can join" value={community.whoCanJoin} />
          <DetailRow icon={DoorOpen} label="Joining" value={community.joining} />
          <DetailRow icon={CreditCard} label="Payment" value={community.payment} />
        </CollapsibleSection>
      </DetailSheet>

      <VerifyCommunityDialog
        open={dialog === "verify"}
        onOpenChange={closeDialog}
        community={community}
        onConfirm={() => {
          onVerify?.(community.id);
          onOpenChange(false);
        }}
      />
      <DeclineCommunityDialog
        open={dialog === "decline"}
        onOpenChange={closeDialog}
        community={community}
        onConfirm={(values) => {
          onDecline?.(community.id, values);
          onOpenChange(false);
        }}
      />
    </>
  );
}
