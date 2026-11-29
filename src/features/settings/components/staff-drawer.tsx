"use client";

import * as React from "react";
import { Banknote, Clock, KeyRound, MessageSquare, Monitor, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollapsibleSection } from "@/components/shared-components/collapsible-section";
import { DetailHeader, DetailSheet } from "@/components/shared-components/detail-sheet";
import { DetailRow } from "@/components/shared-components/detail-row";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { RoleDefinition, StaffMember } from "../types";
import { formatDay, formatMoney, formatStamp, isDeactivated, toneFor } from "../utils";

function RoleOption({
  role,
  checked,
  disabled,
  onSelect,
}: {
  role: RoleDefinition;
  checked: boolean;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <label className="border-border has-[:checked]:bg-muted has-[:checked]:border-foreground/30 has-[:focus-visible]:ring-ring/30 flex cursor-pointer gap-3 rounded-xl border p-3 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60 has-[:focus-visible]:ring-2">
      <input
        type="radio"
        name="staff-role"
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span className="border-border peer-checked:border-foreground mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border peer-checked:[&>span]:scale-100">
        <span className="bg-foreground size-1.5 scale-0 rounded-full transition-transform" />
      </span>
      <span className="space-y-0.5">
        <span className="block text-[11px] font-semibold">{role.name}</span>
        <span className="text-muted-foreground block text-[10px]">{role.description}</span>
      </span>
    </label>
  );
}

export function StaffDrawer({
  open,
  onOpenChange,
  member,
  roles,
  onSave,
  onDeactivate,
  onReactivate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: StaffMember | null;
  roles: RoleDefinition[];
  onSave?: (id: string, role: string) => void;
  onDeactivate?: (id: string) => void;
  onReactivate?: (id: string) => void;
}) {
  const [draftRole, setDraftRole] = React.useState<string | null>(null);

  if (!member) return null;

  const role = draftRole ?? member.role;
  const deactivated = isDeactivated(member.status);

  function handleOpenChange(next: boolean) {
    if (!next) setDraftRole(null);
    onOpenChange(next);
  }

  const footer = (
    <>
      {deactivated ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            onReactivate?.(member.id);
            handleOpenChange(false);
          }}
          className="h-10 rounded-full text-xs"
        >
          Reactivate
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            onDeactivate?.(member.id);
            handleOpenChange(false);
          }}
          className="border-destructive text-destructive hover:text-destructive h-10 rounded-full text-xs"
        >
          Deactivate
        </Button>
      )}
      <Button
        type="button"
        disabled={role === member.role || deactivated}
        onClick={() => {
          onSave?.(member.id, role);
          handleOpenChange(false);
        }}
        className="h-10 rounded-full text-xs"
      >
        Save changes
      </Button>
    </>
  );

  const refunds = member.refundsIssued
    ? `${member.refundsIssued.count} · ${formatMoney(member.refundsIssued.amount)}`
    : "—";

  return (
    <DetailSheet
      open={open}
      onOpenChange={handleOpenChange}
      title={member.name}
      description="Staff role, access and activity this month."
      footer={footer}
    >
      <DetailHeader
        name={member.name}
        badge={<StatusBadge tone={toneFor(member.status)}>{member.status}</StatusBadge>}
        idText={member.email}
        copyValue={member.email}
        copyLabel="Copy email"
        subtitle={`${member.role} · Added ${formatDay(member.addedAt)} by ${member.addedBy}`}
      />

      <CollapsibleSection title="Role">
        <div className="space-y-2">
          {roles.map((r) => (
            <RoleOption
              key={r.name}
              role={r}
              checked={role === r.name}
              disabled={deactivated}
              onSelect={() => setDraftRole(r.name)}
            />
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Access">
        <DetailRow icon={Clock} label="Last active" value={formatStamp(member.lastActiveAt)} />
        <DetailRow icon={Monitor} label="Signed in on" value={member.signedInOn ?? "—"} />
        <DetailRow icon={KeyRound} label="New device check" value={member.newDeviceCheck ?? "—"} />
      </CollapsibleSection>

      <CollapsibleSection title="This month">
        <DetailRow
          icon={MessageSquare}
          label="Support chats resolved"
          value={member.supportChatsResolved?.toString() ?? "—"}
        />
        <DetailRow
          icon={ShieldAlert}
          label="Safety cases handled"
          value={member.safetyCasesHandled?.toString() ?? "—"}
        />
        <DetailRow icon={Banknote} label="Refunds issued" value={refunds} />
      </CollapsibleSection>
    </DetailSheet>
  );
}
