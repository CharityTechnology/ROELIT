"use client";

import * as React from "react";
import { CircleAlert, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BackLink } from "@/components/shared-components/back-link";
import { FormField } from "@/components/shared-components/form-field";
import { getEmailError } from "../validation";
import { AuthHeader } from "./auth-header";

type ForgotPasswordFormProps = {
  defaultEmail?: string;
  error?: string;
  emailError?: string;
  loading?: boolean;
  onSubmit?: (values: { email: string }) => void;
};

export function ForgotPasswordForm({
  defaultEmail = "",
  error,
  emailError,
  loading,
  onSubmit,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = React.useState(defaultEmail);
  const [clientError, setClientError] = React.useState<string>();

  const shownError = emailError ?? clientError;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problem = getEmailError(email);
    setClientError(problem);
    if (problem) return;
    onSubmit?.({ email: email.trim() });
  }

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <BackLink href="/login">Back to sign in</BackLink>
        <AuthHeader
          icon={
            <div className="bg-muted text-foreground flex size-10 items-center justify-center rounded-full">
              <KeyRound className="size-[18px]" />
            </div>
          }
          title="Reset your password"
          description="Enter your work email and we'll send you a link to set a new password."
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

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField label="Work email" htmlFor="email" error={shownError}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (clientError) setClientError(undefined);
            }}
            aria-invalid={!!shownError}
          />
        </FormField>

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full text-sm font-medium"
        >
          {loading ? "Sending..." : "Send reset link"}
        </Button>
      </form>
    </div>
  );
}
