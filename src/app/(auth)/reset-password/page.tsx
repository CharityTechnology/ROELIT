"use client";

import { useRouter } from "next/navigation";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default function Page() {
  const router = useRouter();

  return <ResetPasswordForm onSubmit={() => router.push("/password-updated")} />;
}
