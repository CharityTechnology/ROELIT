"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Applicant, RequestInfoValues } from "../types";

function RequestInfoForm({
  applicant,
  onCancel,
  onSubmit,
}: {
  applicant: Applicant;
  onCancel: () => void;
  onSubmit: (values: RequestInfoValues) => void;
}) {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [message, setMessage] = React.useState("");

  function toggle(id: string) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selected.length === 0) return;
    onSubmit({ documentIds: selected, message: message.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2.5">
        <p className="text-[11px] font-semibold">Documents to resend</p>
        {applicant.documents.map((d) => (
          <label key={d.id} className="flex cursor-pointer items-center gap-2 text-[11px]">
            <Checkbox checked={selected.includes(d.id)} onCheckedChange={() => toggle(d.id)} />
            {d.name}
          </label>
        ))}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="info-message" className="text-[11px] font-semibold">
          Message to the driver
        </label>
        <textarea
          id="info-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Tell them what's wrong with the document and what to send"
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
          disabled={selected.length === 0}
          className="h-10 rounded-full text-xs"
        >
          Send request
        </Button>
      </div>
    </form>
  );
}

export function RequestInfoDialog({
  open,
  onOpenChange,
  applicant,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicant: Applicant;
  onConfirm: (values: RequestInfoValues) => void;
}) {
  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title="Request more information"
      description={`Choose what ${applicant.name.split(" ")[0]} needs to send again. They'll get a notification in the Driver app and via email.`}
    >
      <RequestInfoForm
        applicant={applicant}
        onCancel={() => onOpenChange(false)}
        onSubmit={(values) => {
          onConfirm(values);
          onOpenChange(false);
        }}
      />
    </DialogFrame>
  );
}
