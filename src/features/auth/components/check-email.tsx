"use client";

import * as React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResendPrompt } from "@/components/shared-components/resend-pin";
import { useCountdown } from "@/hooks/use-countdown";
import { AuthHeader } from "./auth-header";

type CheckEmailProps = {
  email?: string;
  expiresInMinutes?: number;
  resending?: boolean;
  onResend?: () => void;
};

export function CheckEmail({
  email = "biobele.owen@roelit.com",
  expiresInMinutes = 30,
  resending,
  onResend,
}: CheckEmailProps) {
  const { remaining, active, start } = useCountdown(30, { startActive: true });
  const [sent, setSent] = React.useState(false);

  function handleResend() {
    setSent(true);
    start();
    onResend?.();
  }

  return (
    <div className="space-y-8">
      <AuthHeader
        icon={
          <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-full">
            <Mail className="size-[18px]" />
          </div>
        }
        title="Check your email"
        description={`We sent a reset link to ${email}. It expires in ${expiresInMinutes} minutes.`}
      />

      <Button asChild variant="outline" className="h-12 w-full rounded-full text-sm font-medium">
        <Link href="/login">Back to sign in</Link>
      </Button>

      <ResendPrompt
        label="Resend link"
        onResend={handleResend}
        secondsLeft={remaining}
        disabled={resending}
        sentMessage={sent && active ? "We sent you a new link." : undefined}
      />
    </div>
  );
}
