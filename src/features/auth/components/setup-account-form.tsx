"use client";

import * as React from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared-components/form-field";
import { PasswordInput } from "@/components/shared-components/password-input";
import { PasswordRequirements } from "@/components/shared-components/password-requirement";
import { getPasswordRequirements, isPasswordValid } from "../types";
import { AuthHeader } from "./auth-header";

type SetupAccountFormProps = {
  inviterName?: string;
  role?: string;
  defaultName?: string;
  email?: string;
  error?: string;
  loading?: boolean;
  onSubmit?: (values: { fullName: string; password: string }) => void;
};

export function SetupAccountForm({
  inviterName = "Tolu Adebayo",
  role = "Operations / Support",
  defaultName = "Biobele Owen",
  email = "biobele.owen@roelit.com",
  error,
  loading,
  onSubmit,
}: SetupAccountFormProps) {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");

  const requirements = getPasswordRequirements(password);
  const mismatch = confirm.length > 0 && confirm !== password;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isPasswordValid(password) || password !== confirm) return;
    const data = new FormData(e.currentTarget);
    onSubmit?.({ fullName: String(data.get("fullName")), password });
  }

  return (
    <div className="space-y-8">
      <AuthHeader
        title="Set up your account"
        description={`${inviterName} invited you to Roelit Control Center as ${role}.`}
      />

      {error && (
        <div
          role="alert"
          className="bg-destructive/10 text-destructive flex items-start gap-2 rounded-xl p-3 text-sm"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField label="Full name" htmlFor="fullName">
          <Input
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            defaultValue={defaultName}
          />
        </FormField>

        <FormField label="Work email" htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            readOnly
            disabled
            className="disabled:bg-muted-foreground/20 disabled:opacity-100"
          />
        </FormField>

        <FormField label="Create password" htmlFor="password">
          <PasswordInput
            id="password"
            name="password"
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormField>

        <FormField
          label="Confirm password"
          htmlFor="confirm"
          error={mismatch ? "Passwords don't match" : undefined}
        >
          <PasswordInput
            id="confirm"
            name="confirm"
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-invalid={mismatch}
          />
        </FormField>

        <PasswordRequirements requirements={requirements} />

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full text-sm font-medium"
        >
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </div>
  );
}
