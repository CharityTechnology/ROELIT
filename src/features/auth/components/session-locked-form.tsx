"use client";

import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/shared-components/form-field";
import { PasswordInput } from "@/components/shared-components/password-input";
import { UserChip } from "@/components/shared-components/user-chip";
import { AuthHeader } from "./auth-header";

type SessionLockedFormProps = {
  name?: string;
  role?: string;
  idleMinutes?: number;
  error?: string;
  passwordError?: string;
  loading?: boolean;
  onSubmit?: (values: { password: string }) => void;
};

export function SessionLockedForm({
  name = "Biobele Owen",
  role = "Operations / Support",
  idleMinutes = 30,
  error,
  passwordError,
  loading,
  onSubmit,
}: SessionLockedFormProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSubmit?.({ password: String(data.get("password")) });
  }

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <UserChip name={name} role={role} />
        <AuthHeader
          title="Your session is locked"
          description={`We lock the Control Center after ${idleMinutes} minutes without activity. Enter your password to pick up where you left off.`}
        />
      </div>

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
        <FormField label="Password" htmlFor="password" error={passwordError}>
          <PasswordInput
            id="password"
            name="password"
            required
            autoComplete="current-password"
            aria-invalid={!!passwordError}
          />
        </FormField>

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full text-sm font-medium"
        >
          {loading ? "Unlocking..." : "Unlock"}
        </Button>
      </form>

      <p className="text-muted-foreground text-xs">
        Not you?{" "}
        <Link href="/login" className="text-foreground font-semibold">
          Sign in with another account
        </Link>
      </p>
    </div>
  );
}
