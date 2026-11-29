"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Community, DeclineValues } from "../types";
import { firstName } from "../utils";

function DeclineForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (values: DeclineValues) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [feedback, setFeedback] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!reason.trim()) return;
    onSubmit({ reason: reason.trim(), feedback: feedback.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="decline-reason" className="text-[11px] font-semibold">
          Reason
        </label>
        <input
          id="decline-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Proof of operating address is missing"
          className="bg-muted placeholder:text-muted-foreground h-10 w-full rounded-xl px-3 text-[11px] outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="decline-feedback" className="text-[11px] font-semibold">
          Feedback to the community admin
        </label>
        <textarea
          id="decline-feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          rows={3}
          placeholder="Tell them what to fix before they submit again"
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
          Decline community
        </Button>
      </div>
    </form>
  );
}

export function DeclineCommunityDialog({
  open,
  onOpenChange,
  community,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community: Community;
  onConfirm: (values: DeclineValues) => void;
}) {
  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Decline ${community.name}?`}
      description={`${firstName(community.adminName)} will see your feedback under “Review feedback” in the app, fix it and submit again.`}
    >
      <DeclineForm
        onCancel={() => onOpenChange(false)}
        onSubmit={(values) => {
          onConfirm(values);
          onOpenChange(false);
        }}
      />
    </DialogFrame>
  );
}
