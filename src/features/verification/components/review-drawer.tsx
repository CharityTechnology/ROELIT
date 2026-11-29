"use client";

import * as React from "react";
import {
  Box,
  CalendarClock,
  Camera,
  Car,
  FileText,
  Image as ImageIcon,
  Mail,
  MapPin,
  Palette,
  Phone,
  ShieldCheck,
  Tag,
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
import { ActivityTimeline } from "@/components/shared-components/activity-timeline";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { CopyId } from "@/components/shared-components/copy-id";
import { DetailRow } from "@/components/shared-components/detail-row";
import { SegmentedProgress } from "@/components/shared-components/segemented-progress";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type {
  Applicant,
  DocumentDecision,
  DocumentKind,
  RejectValues,
  RequestInfoValues,
} from "../types";
import { applicantTone, documentTone, getInitials, verifiedCount } from "../utils";
import { ApproveDriverDialog } from "./approve-driver-dialog";
import { DocumentViewer } from "./document-viewer";
import { RejectDriverDialog } from "./reject-driver-dialog";
import { RequestInfoDialog } from "./request-info-dialog";

const documentIcons: Record<DocumentKind, typeof FileText> = {
  photo: Camera,
  id: FileText,
  licence: FileText,
  registration: FileText,
  "vehicle-photos": ImageIcon,
};

type ActiveDialog = "approve" | "reject" | "request" | null;

type ReviewDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicant: Applicant | null;
  onDecideDocument?: (
    applicantId: string,
    documentId: string,
    decision: DocumentDecision,
    note?: string,
  ) => void;
  onApprove?: (applicantId: string) => void;
  onReject?: (applicantId: string, values: RejectValues) => void;
  onRequestInfo?: (applicantId: string, values: RequestInfoValues) => void;
};

export function ReviewDrawer({
  open,
  onOpenChange,
  applicant,
  onDecideDocument,
  onApprove,
  onReject,
  onRequestInfo,
}: ReviewDrawerProps) {
  const [activeDocId, setActiveDocId] = React.useState<string | null>(null);
  const [viewerOpen, setViewerOpen] = React.useState(false);
  const [dialog, setDialog] = React.useState<ActiveDialog>(null);

  if (!applicant) return null;

  const activeDoc = applicant.documents.find((d) => d.id === activeDocId) ?? null;
  const verified = verifiedCount(applicant);
  const total = applicant.documents.length;
  const canApprove = verified === total && applicant.status !== "Verified";
  const canReject = applicant.status !== "Rejected";

  function closeDialog(next: boolean) {
    if (!next) setDialog(null);
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="gap-0 rounded-3xl p-0 data-[side=right]:top-3 data-[side=right]:right-3 data-[side=right]:bottom-3 data-[side=right]:h-auto data-[side=right]:w-full data-[side=right]:sm:max-w-[520px]"
        >
          <SheetTitle className="sr-only">Review {applicant.name}</SheetTitle>
          <SheetDescription className="sr-only">
            Review this driver’s details and documents.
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
                {getInitials(applicant.name)}
              </span>
              <div className="space-y-1">
                <CopyId value={applicant.driverId} label="Copy driver ID" />
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {applicant.name}
                  <StatusBadge tone={applicantTone[applicant.status]}>
                    {applicant.status}
                  </StatusBadge>
                </p>
                <p className="text-muted-foreground text-[10px]">
                  Applied {applicant.appliedAgo} · {applicant.location}
                </p>
              </div>
            </div>

            <CollapsibleSection title="Personal information">
              <DetailRow icon={Phone} label="Phone number" value={applicant.personal.phone} />
              <DetailRow icon={Mail} label="Email address" value={applicant.personal.email} />
              <DetailRow
                icon={CalendarClock}
                label="Date of birth"
                value={applicant.personal.dob}
              />
              <DetailRow icon={MapPin} label="Location" value={applicant.location} />
              <DetailRow icon={ShieldCheck} label="Identity" value={applicant.personal.identity} />
            </CollapsibleSection>

            <CollapsibleSection title="Vehicle">
              <DetailRow icon={Car} label="Vehicle type" value={applicant.vehicle.type} />
              <DetailRow icon={Box} label="Make & model" value={applicant.vehicle.makeModel} />
              <DetailRow
                icon={CalendarClock}
                label="Year of manufacture"
                value={applicant.vehicle.year}
              />
              <DetailRow icon={Palette} label="Colour" value={applicant.vehicle.colour} />
              <DetailRow icon={Tag} label="Plate number" value={applicant.vehicle.plate} />
            </CollapsibleSection>

            <CollapsibleSection title="Documents" aside={`${verified} of ${total} verified`}>
              <SegmentedProgress total={total} value={verified} className="mb-2" />
              <ul>
                {applicant.documents.map((d) => {
                  const Icon = documentIcons[d.kind];
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDocId(d.id);
                          setViewerOpen(true);
                        }}
                        className="hover:bg-muted flex w-full items-center gap-3 rounded-xl px-1 py-3 text-left"
                      >
                        <Icon className="text-muted-foreground size-4 shrink-0" />
                        <div className="min-w-0 flex-1 text-[11px]">
                          <p className="font-medium">{d.name}</p>
                          <p className="text-muted-foreground truncate text-[10px]">{d.meta}</p>
                        </div>
                        <StatusBadge tone={documentTone[d.status]}>{d.status}</StatusBadge>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </CollapsibleSection>

            <CollapsibleSection title="Activity">
              <ActivityTimeline items={applicant.activity} />
            </CollapsibleSection>
          </div>

          <div className="border-border flex items-center justify-between gap-3 border-t px-6 py-4">
            <button
              type="button"
              onClick={() => setDialog("request")}
              className="text-xs font-semibold underline"
            >
              Request info
            </button>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!canReject}
                onClick={() => setDialog("reject")}
                className="border-destructive text-destructive hover:text-destructive h-10 rounded-full px-5 text-xs"
              >
                Reject
              </Button>
              <Button
                type="button"
                disabled={!canApprove}
                onClick={() => setDialog("approve")}
                className="h-10 rounded-full px-5 text-xs"
              >
                Approve driver
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <DocumentViewer
        open={viewerOpen}
        onOpenChange={setViewerOpen}
        document={activeDoc}
        applicantName={applicant.name}
        onDecide={(decision, note) =>
          activeDoc && onDecideDocument?.(applicant.id, activeDoc.id, decision, note)
        }
      />

      <ApproveDriverDialog
        open={dialog === "approve"}
        onOpenChange={closeDialog}
        applicant={applicant}
        onConfirm={() => onApprove?.(applicant.id)}
      />
      <RejectDriverDialog
        open={dialog === "reject"}
        onOpenChange={closeDialog}
        applicant={applicant}
        onConfirm={(values) => onReject?.(applicant.id, values)}
      />
      <RequestInfoDialog
        open={dialog === "request"}
        onOpenChange={closeDialog}
        applicant={applicant}
        onConfirm={(values) => onRequestInfo?.(applicant.id, values)}
      />
    </>
  );
}
