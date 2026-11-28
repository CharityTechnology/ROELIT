import Link from "next/link";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthHeader } from "./auth-header";

type InviteExpiredProps = {
  validForDays?: number;
};

export function InviteExpired({ validForDays = 7 }: InviteExpiredProps) {
  return (
    <div className="space-y-8">
      <AuthHeader
        icon={
          <div className="bg-warning/10 text-warning flex size-10 items-center justify-center rounded-full">
            <Clock className="size-[18px]" />
          </div>
        }
        title="This invite has expired"
        description={`Invite links last ${validForDays} days. Ask your Super Admin to send you a new one.`}
      />

      <Button asChild variant="outline" className="h-12 w-full rounded-full text-sm font-medium">
        <Link href="/login">Back to sign in</Link>
      </Button>
    </div>
  );
}
