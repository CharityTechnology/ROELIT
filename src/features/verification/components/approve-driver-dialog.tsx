"use client";

import { Button } from "@/components/ui/button";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Applicant } from "../types";
import { verifiedCount } from "../utils";

export function ApproveDriverDialog({
  open,
  onOpenChange,
  applicant,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicant: Applicant;
  onConfirm: () => void;
}) {
  const rows = [
    { label: "Vehicle", value: `${applicant.vehicle.makeModel} ${applicant.vehicle.year}` },
    { label: "License number", value: applicant.vehicle.plate },
    { label: "Ride types", value: applicant.vehicle.rideTypes },
    {
      label: "Accepted documents",
      value: `${verifiedCount(applicant)}/${applicant.documents.length}`,
    },
  ];

  function confirm() {
    onConfirm();
    onOpenChange(false);
  }

  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Approve ${applicant.name}?`}
      description="They'll get a notification and can go online straight away."
    >
      <dl className="space-y-4 text-[11px]">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className="font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
          className="h-10 rounded-full text-xs"
        >
          Cancel
        </Button>
        <Button type="button" onClick={confirm} className="h-10 rounded-full text-xs">
          Approve driver
        </Button>
      </div>
    </DialogFrame>
  );
}
