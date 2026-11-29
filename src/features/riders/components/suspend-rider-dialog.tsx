"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Rider, SuspendValues } from "../types";

const defaultMessage =
  "We’ve suspended your account. Contact support if you think this is a mistake.";

function SuspendForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (values: SuspendValues) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [message, setMessage] = React.useState(defaultMessage);
  const [notify, setNotify] = React.useState(true);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!reason.trim()) return;
    onSubmit({ reason: reason.trim(), message: message.trim(), notify });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="suspend-reason" className="text-[11px] font-semibold">
          Reason
        </label>
        <input
          id="suspend-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Repeated no-shows at pickup"
          className="bg-muted placeholder:text-muted-foreground h-10 w-full rounded-xl px-3 text-[11px] outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="suspend-message" className="text-[11px] font-semibold">
          Message to the rider
        </label>
        <textarea
          id="suspend-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="bg-muted placeholder:text-muted-foreground w-full resize-none rounded-xl px-3 py-3 text-[11px] outline-none"
        />
      </div>

      <label
        htmlFor="suspend-notify"
        className="flex cursor-pointer items-center gap-2 text-[11px]"
      >
        <Checkbox
          id="suspend-notify"
          checked={notify}
          onCheckedChange={(v) => setNotify(v === true)}
        />
        Notify them by email and in the app
      </label>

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
          Suspend rider
        </Button>
      </div>
    </form>
  );
}

export function SuspendRiderDialog({
  open,
  onOpenChange,
  rider,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rider: Rider;
  onConfirm: (values: SuspendValues) => void;
}) {
  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Suspend ${rider.name}?`}
      description="They won’t be able to book trips until you lift the suspension. Any trip in progress will finish normally."
    >
      <SuspendForm
        onCancel={() => onOpenChange(false)}
        onSubmit={(values) => {
          onConfirm(values);
          onOpenChange(false);
        }}
      />
    </DialogFrame>
  );
}
