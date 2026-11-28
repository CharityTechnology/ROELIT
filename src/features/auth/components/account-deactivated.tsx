import Link from "next/link";
import { Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthHeader } from "./auth-header";

export function AccountDeactivated() {
  return (
    <div className="space-y-8">
      <AuthHeader
        icon={
          <div className="bg-destructive/10 text-destructive flex size-10 items-center justify-center rounded-full">
            <Ban className="size-[18px]" />
          </div>
        }
        title="Your account has been deactivated"
        description="You no longer have access to Roelit Control Center. If you think this is a mistake, contact your Super Admin."
      />

      <Button asChild variant="outline" className="h-12 w-full rounded-full text-sm font-medium">
        <Link href="/login">Back to sign in</Link>
      </Button>
    </div>
  );
}
