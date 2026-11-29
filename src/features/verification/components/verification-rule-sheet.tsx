"use client";

import * as React from "react";
import { format } from "date-fns";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import {
  automaticChecks,
  limitFields,
  postApprovalRules,
  signupRules,
  type RuleToggle,
} from "../rules";
import type { RuleLimits, VerificationRules } from "../types";

type LimitDraft = Record<keyof RuleLimits, string>;

function toDraft(limits: RuleLimits): LimitDraft {
  return Object.fromEntries(Object.entries(limits).map(([k, v]) => [k, String(v)])) as LimitDraft;
}

function ToggleGroup({
  title,
  note,
  rules,
  toggles,
  onToggle,
}: {
  title: string;
  note?: string;
  rules: RuleToggle[];
  toggles: Record<string, boolean>;
  onToggle: (id: string, value: boolean) => void;
}) {
  return (
    <section className="border-border border-t py-4 first:border-t-0 first:pt-0">
      <h3 className="text-xs font-semibold">{title}</h3>
      {note && <p className="text-muted-foreground mt-1 text-[10px]">{note}</p>}
      <div className="mt-1">
        {rules.map((rule) => (
          <div key={rule.id} className="flex items-start justify-between gap-4 py-2.5">
            <div className="space-y-0.5">
              <label htmlFor={rule.id} className="text-[11px] font-semibold">
                {rule.label}
              </label>
              <p className="text-muted-foreground text-[10px]">{rule.description}</p>
            </div>
            <Switch
              id={rule.id}
              checked={toggles[rule.id] ?? false}
              onCheckedChange={(v) => onToggle(rule.id, v)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function LimitField({
  id,
  label,
  suffix,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  suffix?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-[11px] font-semibold">
        {label}
      </label>
      <div className="bg-muted focus-within:ring-ring/30 flex h-10 items-center rounded-xl px-3 text-[11px] focus-within:ring-2">
        <input
          id={id}
          value={value}
          inputMode="numeric"
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          aria-invalid={!!error}
          style={{ width: `${Math.max(value.length, 1)}ch` }}
          className="bg-transparent outline-none"
        />
        {suffix && <span className="ml-1">{suffix}</span>}
      </div>
      {error && <p className="text-destructive text-[10px]">{error}</p>}
    </div>
  );
}

function RulesForm({
  rules,
  onSave,
  onCancel,
}: {
  rules: VerificationRules;
  onSave: (rules: VerificationRules) => void;
  onCancel: () => void;
}) {
  const [toggles, setToggles] = React.useState(rules.toggles);
  const [limits, setLimits] = React.useState<LimitDraft>(() => toDraft(rules.limits));

  const errors = Object.fromEntries(
    limitFields.map(({ key, min, max }) => {
      const raw = limits[key].trim();
      const n = Number(raw);
      const invalid = raw === "" || !Number.isInteger(n) || n < min || n > max;
      return [key, invalid ? `Enter a number from ${min} to ${max}` : undefined];
    }),
  ) as Record<keyof RuleLimits, string | undefined>;

  const hasErrors = Object.values(errors).some(Boolean);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (hasErrors) return;
    onSave({
      toggles,
      limits: Object.fromEntries(
        Object.entries(limits).map(([k, v]) => [k, Number(v)]),
      ) as RuleLimits,
      lastEdited: format(new Date(), "d MMM yyyy"),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
        <div className="space-y-1.5">
          <SheetTitle className="text-sm font-semibold">Verification rules</SheetTitle>
          <SheetDescription className="text-muted-foreground text-[11px]">
            Set what every driver must submit and pass before they can start taking trips.
          </SheetDescription>
        </div>
        <SheetClose asChild>
          <button
            type="button"
            aria-label="Close"
            className="border-border flex size-8 shrink-0 items-center justify-center rounded-full border"
          >
            <X className="size-4" />
          </button>
        </SheetClose>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-4">
        <ToggleGroup
          title="Required at sign-up"
          rules={signupRules}
          toggles={toggles}
          onToggle={(id, v) => setToggles((t) => ({ ...t, [id]: v }))}
        />
        <ToggleGroup
          title="Required after approval"
          note="Drivers upload these from Vehicles & documents. Trips pause if they are missing after the grace period."
          rules={postApprovalRules}
          toggles={toggles}
          onToggle={(id, v) => setToggles((t) => ({ ...t, [id]: v }))}
        />
        <ToggleGroup
          title="Automatic checks"
          rules={automaticChecks}
          toggles={toggles}
          onToggle={(id, v) => setToggles((t) => ({ ...t, [id]: v }))}
        />

        <section className="border-border border-t py-4">
          <h3 className="text-xs font-semibold">Limits</h3>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4">
            {limitFields.map((f) => (
              <LimitField
                key={f.key}
                id={`limit-${f.key}`}
                label={f.label}
                suffix={f.suffix}
                value={limits[f.key]}
                error={errors[f.key]}
                onChange={(v) => setLimits((l) => ({ ...l, [f.key]: v }))}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="border-border flex items-center justify-between gap-3 border-t px-6 py-4">
        <p className="text-muted-foreground text-[10px]">Last edited {rules.lastEdited}</p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="h-10 rounded-full px-5 text-xs"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={hasErrors} className="h-10 rounded-full px-5 text-xs">
            Save changes
          </Button>
        </div>
      </div>
    </form>
  );
}

export function VerificationRulesSheet({
  open,
  onOpenChange,
  rules,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rules: VerificationRules;
  onSave: (rules: VerificationRules) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 rounded-3xl p-0 data-[side=right]:top-3 data-[side=right]:right-3 data-[side=right]:bottom-3 data-[side=right]:h-auto data-[side=right]:w-full data-[side=right]:sm:max-w-[520px]"
      >
        <RulesForm
          rules={rules}
          onCancel={() => onOpenChange(false)}
          onSave={(next) => {
            onSave(next);
            onOpenChange(false);
          }}
        />
      </SheetContent>
    </Sheet>
  );
}
