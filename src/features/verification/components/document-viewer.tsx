"use client";

import * as React from "react";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { DocumentDecision, VerificationDocument } from "../types";
import { checklistFor, documentTone, getInitials } from "../utils";

function DocumentPreview({
  document,
  applicantName,
  zoom,
}: {
  document: VerificationDocument;
  applicantName: string;
  zoom: number;
}) {
  const isOfficial = document.kind === "licence" || document.kind === "id";

  return (
    <div
      style={{ transform: `scale(${zoom / 100})` }}
      className="origin-center transition-transform"
    >
      {document.previewUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={document.previewUrl} alt={document.name} className="max-h-72 rounded-xl" />
      ) : (
        <div className="bg-card w-[320px] space-y-3 rounded-2xl p-5 shadow-sm">
          <p className="text-muted-foreground text-[9px] tracking-wide uppercase">
            {isOfficial ? "Federal Republic of Nigeria" : "Submitted document"}
          </p>
          <p className="text-sm font-semibold">
            {document.kind === "licence" ? "National Driver’s Licence" : document.name}
          </p>
          <div className="flex gap-3">
            <div className="bg-success/10 text-chart-1 dark:text-success flex h-24 w-20 shrink-0 items-center justify-center rounded-lg text-lg font-semibold">
              {getInitials(applicantName)}
            </div>
            <dl className="space-y-1.5 text-[10px]">
              <div>
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-semibold uppercase">{applicantName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Details</dt>
                <dd className="font-semibold">{document.meta}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

function ViewerBody({
  document,
  applicantName,
  onDecide,
  onClose,
}: {
  document: VerificationDocument;
  applicantName: string;
  onDecide?: (decision: DocumentDecision, note?: string) => void;
  onClose: () => void;
}) {
  const checklist = checklistFor(document.kind);
  const [checked, setChecked] = React.useState<string[]>([]);
  const [note, setNote] = React.useState("");
  const [zoom, setZoom] = React.useState(100);

  const allChecked = checked.length === checklist.length;

  function toggle(item: string) {
    setChecked((c) => (c.includes(item) ? c.filter((x) => x !== item) : [...c, item]));
  }

  function decide(decision: DocumentDecision) {
    onDecide?.(decision, note.trim() || undefined);
    onClose();
  }

  return (
    <div className="grid md:grid-cols-[1.4fr_1fr]">
      <div className="bg-muted flex min-h-64 flex-col items-center justify-center gap-5 overflow-hidden p-6 md:min-h-[480px]">
        <DocumentPreview document={document} applicantName={applicantName} zoom={zoom} />
        <div className="border-border bg-card flex items-center gap-4 rounded-full border px-2 py-1 text-[11px]">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 50}
            onClick={() => setZoom((z) => z - 25)}
            className="flex size-6 items-center justify-center disabled:opacity-40"
          >
            <Minus className="size-3" />
          </button>
          <span className="w-10 text-center font-semibold">{zoom}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 200}
            onClick={() => setZoom((z) => z + 25)}
            className="flex size-6 items-center justify-center disabled:opacity-40"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle className="text-sm font-semibold">{document.name}</DialogTitle>
            <StatusBadge tone={documentTone[document.status]}>{document.status}</StatusBadge>
          </div>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close"
              className="border-border flex size-7 shrink-0 items-center justify-center rounded-full border"
            >
              <X className="size-3.5" />
            </button>
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">
          Review this document and accept or reject it.
        </DialogDescription>

        <div className="space-y-2.5">
          <p className="text-[11px] font-semibold">Check before accepting</p>
          {checklist.map((item) => (
            <label key={item} className="flex cursor-pointer items-center gap-2 text-[11px]">
              <Checkbox checked={checked.includes(item)} onCheckedChange={() => toggle(item)} />
              {item}
            </label>
          ))}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="doc-note" className="text-[11px] font-semibold">
            Note (optional)
          </label>
          <textarea
            id="doc-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Add a note for the team"
            className="bg-muted placeholder:text-muted-foreground w-full resize-none rounded-xl px-3 py-3 text-[11px] outline-none"
          />
        </div>

        <div className="mt-auto flex gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => decide("Rejected")}
            className="h-10 flex-1 rounded-full text-xs"
          >
            Reject document
          </Button>
          <Button
            type="button"
            disabled={!allChecked}
            onClick={() => decide("Verified")}
            className="h-10 flex-1 rounded-full text-xs"
          >
            Accept document
          </Button>
        </div>
      </div>
    </div>
  );
}

export function DocumentViewer({
  open,
  onOpenChange,
  document,
  applicantName,
  onDecide,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  document: VerificationDocument | null;
  applicantName: string;
  onDecide?: (decision: DocumentDecision, note?: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-3xl"
      >
        {document && (
          <ViewerBody
            key={document.id}
            document={document}
            applicantName={applicantName}
            onDecide={onDecide}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
