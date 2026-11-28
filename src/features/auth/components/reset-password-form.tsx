"use client";

import * as React from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/shared-components/form-field";
import { PasswordInput } from "@/components/shared-components/password-input";
import { PasswordRequirements } from "@/components/shared-components/password-requirement";
import { getPasswordRequirements, isPasswordValid } from "../types";
import { AuthHeader } from "./auth-header";

type ResetPasswordFormProps = {
  error?: string;
  loading?: boolean;
  onSubmit?: (values: { password: string }) => void;
};

export function ResetPasswordForm({ error, loading, onSubmit }: ResetPasswordFormProps) {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");

  const requirements = getPasswordRequirements(password);
  const mismatch = confirm.length > 0 && confirm !== password;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isPasswordValid(password) || password !== confirm) return;
    onSubmit?.({ password });
  }

  return (
    <div className="space-y-8">
      <AuthHeader
        title="Set a new password"
        description="Choose a strong password you haven't used on Roelit before."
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
        <FormField label="New password" htmlFor="password">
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
          {loading ? "Updating..." : "Update password"}
        </Button>
      </form>
    </div>
  );
}
