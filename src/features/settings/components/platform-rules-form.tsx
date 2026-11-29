"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ruleSections, validateField } from "../rules";
import type { PlatformRules, RuleField, RuleValues } from "../types";
import { formatSaved } from "../utils";

function FieldControl({
  field,
  value,
  error,
  onChange,
}: {
  field: RuleField;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const numeric = field.kind !== "text";
  const display = field.kind === "money" && value ? Number(value).toLocaleString("en-US") : value;

  return (
    <div className={field.wide ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
      <label htmlFor={field.id} className="text-[11px] font-semibold">
        {field.label}
      </label>
      <div className="bg-muted focus-within:ring-ring/30 flex h-10 items-center gap-1 rounded-xl px-3 text-[11px] focus-within:ring-2">
        {field.kind === "money" && <span>₦</span>}
        <input
          id={field.id}
          value={display}
          inputMode={numeric ? "numeric" : undefined}
          onChange={(e) => onChange(numeric ? e.target.value.replace(/\D/g, "") : e.target.value)}
          aria-invalid={!!error}
          style={numeric ? { width: `${Math.max(display.length, 1)}ch` } : undefined}
          className={
            numeric ? "bg-transparent outline-none" : "min-w-0 flex-1 bg-transparent outline-none"
          }
        />
        {field.kind === "percent" && <span>%</span>}
        {field.kind === "days" && <span>days</span>}
      </div>
      {error ? (
        <p className="text-destructive text-[10px]">{error}</p>
      ) : (
        field.hint && <p className="text-muted-foreground text-[10px]">{field.hint}</p>
      )}
    </div>
  );
}

export function PlatformRulesForm({
  rules,
  onSave,
}: {
  rules: PlatformRules;
  onSave: (next: RuleValues) => void;
}) {
  const [values, setValues] = React.useState(rules.values);
  const [switches, setSwitches] = React.useState(rules.switches);
  const [showErrors, setShowErrors] = React.useState(false);

  const dirty =
    JSON.stringify({ values, switches }) !==
    JSON.stringify({ values: rules.values, switches: rules.switches });

  const allFields = ruleSections.flatMap((s) => s.fields);
  const errors = Object.fromEntries(
    allFields.map((f) => [f.id, validateField(f, values[f.id] ?? "")]),
  );
  const hasErrors = Object.values(errors).some(Boolean);

  function discard() {
    setValues(rules.values);
    setSwitches(rules.switches);
    setShowErrors(false);
  }

  function save() {
    if (hasErrors) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    onSave({ values, switches });
  }

  return (
    <div className="space-y-8">
      {ruleSections.map((section) => (
        <section key={section.id} className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <div className="space-y-1.5">
            <h2 className="text-xs font-semibold">{section.title}</h2>
            <p className="text-muted-foreground max-w-xs text-[11px]">{section.description}</p>
          </div>

          <div className="bg-card space-y-5 rounded-2xl p-5">
            <div className="grid gap-x-3 gap-y-4 sm:grid-cols-2">
              {section.fields.map((f) => (
                <FieldControl
                  key={f.id}
                  field={f}
                  value={values[f.id] ?? ""}
                  error={showErrors ? errors[f.id] : undefined}
                  onChange={(v) => setValues((s) => ({ ...s, [f.id]: v }))}
                />
              ))}
            </div>

            {section.switches?.map((sw) => (
              <div key={sw.id} className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <label htmlFor={sw.id} className="text-[11px] font-semibold">
                    {sw.label}
                  </label>
                  <p className="text-muted-foreground text-[10px]">{sw.description}</p>
                </div>
                <Switch
                  id={sw.id}
                  checked={switches[sw.id] ?? false}
                  onCheckedChange={(v) => setSwitches((s) => ({ ...s, [sw.id]: v }))}
                />
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted-foreground text-[10px]">
          Last saved by {rules.savedBy} · {formatSaved(rules.savedAt)}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={!dirty}
            onClick={discard}
            className="h-10 rounded-full px-5 text-xs"
          >
            Discard changes
          </Button>
          <Button
            type="button"
            disabled={!dirty}
            onClick={save}
            className="h-10 rounded-full px-5 text-xs"
          >
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}
