"use client";

import { Button } from "@/components/ui/button";
import { DialogFrame } from "@/components/shared-components/dialog-frame";
import type { Community } from "../types";
import { firstName } from "../utils";

export function VerifyCommunityDialog({
  open,
  onOpenChange,
  community,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community: Community;
  onConfirm: () => void;
}) {
  const checked = community.documents.filter((d) => d.checked).length;

  const rows = [
    { label: "Type", value: community.type },
    { label: "Community admin", value: community.adminName },
    { label: "Joining", value: community.joining },
    { label: "Documents checked", value: `${checked}/${community.documents.length}` },
  ];

  function confirm() {
    onConfirm();
    onOpenChange(false);
  }

  return (
    <DialogFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Verify ${community.name}?`}
      description={`${firstName(community.adminName)} gets an email and an in-app notification. The community gets a verified badge and people can start joining.`}
    >
      <dl className="space-y-4 text-[11px]">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className="text-right font-medium">{r.value}</dd>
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
          Verify community
        </Button>
      </div>
    </DialogFrame>
  );
}
