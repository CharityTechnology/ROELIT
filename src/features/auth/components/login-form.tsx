"use client";

import * as React from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared-components/form-field";
import { PasswordInput } from "@/components/shared-components/password-input";
import { getEmailError } from "../validation";
import { AuthHeader } from "./auth-header";

type LoginFormProps = {
  error?: string;
  loading?: boolean;
  passwordError?: string;
  onSubmit?: (values: { email: string; password: string }) => void;
};

export function LoginForm({ error, loading, onSubmit, passwordError }: LoginFormProps) {
  const [emailProblem, setEmailProblem] = React.useState<string>();
  const [passwordProblem, setPasswordProblem] = React.useState<string>();

  const shownPasswordError = passwordError ?? passwordProblem;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));
    const password = String(data.get("password"));

    const nextEmailProblem = getEmailError(email);
    const nextPasswordProblem = password ? undefined : "Enter your password";
    setEmailProblem(nextEmailProblem);
    setPasswordProblem(nextPasswordProblem);
    if (nextEmailProblem || nextPasswordProblem) return;

    onSubmit?.({ email: email.trim(), password });
  }

  return (
    <div className="space-y-8">
      <AuthHeader title="Welcome back" description="Sign in with your Roelit work email." />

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
        <FormField label="Work email" htmlFor="email" error={emailProblem}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            onChange={() => emailProblem && setEmailProblem(undefined)}
            aria-invalid={!!emailProblem}
          />
        </FormField>

        <FormField label="Password" htmlFor="password" error={shownPasswordError}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            onChange={() => passwordProblem && setPasswordProblem(undefined)}
            aria-invalid={!!shownPasswordError}
          />
        </FormField>

        <div className="text-right">
          <Link href="/forgot-password" className="text-xs font-semibold underline">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-full text-sm font-medium"
        >
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p className="text-muted-foreground text-xs">© 2026 Roelit · All rights reserved.</p>
    </div>
  );
}
