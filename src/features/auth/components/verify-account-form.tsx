"use client";

import * as React from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { BackLink } from "@/components/shared-components/back-link";
import { OtpInput } from "@/components/shared-components/otp-input";
import { ResendPrompt } from "@/components/shared-components/resend-pin";
import { useCountdown } from "@/hooks/use-countdown";
import { AuthHeader } from "./auth-header";

const CODE_LENGTH = 6;

type VerifyDeviceFormProps = {
  email?: string;
  error?: string;
  loading?: boolean;
  onSubmit?: (values: { code: string; trustDevice: boolean }) => void;
  onResend?: () => void;
};

export function VerifyDeviceForm({
  email = "biobele.owen@roelit.com",
  error,
  loading,
  onSubmit,
  onResend,
}: VerifyDeviceFormProps) {
  const [code, setCode] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const { remaining, active, start } = useCountdown(30, { startActive: true });

  const complete = code.length === CODE_LENGTH;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!complete) return;
    const data = new FormData(e.currentTarget);
    onSubmit?.({ code, trustDevice: data.get("trust") === "on" });
  }

  function handleResend() {
    setSent(true);
    start();
    onResend?.();
  }

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <BackLink href="/login">Back to sign in</BackLink>
        <AuthHeader
          icon={
            <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-full">
              <Mail className="size-[18px]" />
            </div>
          }
          title="Check your email for a code"
          description={`You're signing in from a new device. We sent a ${CODE_LENGTH}-digit code to ${email}.`}
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <OtpInput length={CODE_LENGTH} onChange={setCode} />
        {error && <p className="text-destructive text-xs">{error}</p>}

        <div className="flex items-center gap-2">
          <Checkbox id="trust" name="trust" defaultChecked />
          <Label htmlFor="trust" className="text-xs font-normal">
            Trust this device for 30 days
          </Label>
        </div>

        <Button
          type="submit"
          disabled={loading || !complete}
          className="h-12 w-full rounded-full text-sm font-medium"
        >
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </form>

      <ResendPrompt
        label="Resend code"
        onResend={handleResend}
        secondsLeft={remaining}
        sentMessage={sent && active ? "We sent you a new code." : undefined}
      />
    </div>
  );
}
