"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Applicant, RejectValues } from "../types";

function RejectForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (values: RejectValues) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [message, setMessage] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!reason.trim()) return;
    onSubmit({ reason: reason.trim(), message: message.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="reject-reason" className="text-[11px] font-semibold">
          Reason
        </label>
        <input
          id="reject-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Driver's licence has expired"
          className="bg-muted placeholder:text-muted-foreground h-10 w-full rounded-xl px-3 text-[11px] outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="reject-message" className="text-[11px] font-semibold">
          Message to the driver
        </label>
        <textarea
          id="reject-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Explain what needs to change before they apply again"
          className="bg-muted placeholder:text-muted-foreground w-full resize-none rounded-xl px-3 py-3 text-[11px] outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-10 rounded-full text-xs"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="destructive"
          disabled={!reason.trim()}
          className="h-10 rounded-full text-xs"
        >
          Reject driver
        </Button>
      </div>
    </form>
  );
}

export function RejectDriverDialog({
  open,
  onOpenChange,
  applicant,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicant: Applicant;
  onConfirm: (values: RejectValues) => void;
}) {
  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Reject ${applicant.name}?`}
      description={`Tell ${applicant.name.split(" ")[0]} why, so they know what to fix if they apply again.`}
    >
      <RejectForm
        onCancel={() => onOpenChange(false)}
        onSubmit={(values) => {
          onConfirm(values);
          onOpenChange(false);
        }}
      />
    </DialogFrame>
  );
}
