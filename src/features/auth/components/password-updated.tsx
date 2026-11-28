import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthHeader } from "./auth-header";

export function PasswordUpdated() {
  return (
    <div className="space-y-8">
      <AuthHeader
        icon={
          <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-full">
            <CircleCheck className="size-[18px]" />
          </div>
        }
        title="Password updated"
        description="You can now sign in with your new password. For your security, other devices have been signed out."
      />

      <Button asChild className="h-12 w-full rounded-full text-sm font-medium">
        <Link href="/login">Sign in</Link>
      </Button>
    </div>
  );
}
