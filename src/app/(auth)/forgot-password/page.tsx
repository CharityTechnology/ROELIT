"use client";

import { useRouter } from "next/navigation";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function Page() {
  const router = useRouter();

  return (
    <ForgotPasswordForm
      onSubmit={({ email }) => router.push(`/check-email?email=${encodeURIComponent(email)}`)}
    />
  );
}
