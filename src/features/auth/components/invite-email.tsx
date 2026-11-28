import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type InviteEmailProps = {
  name?: string;
  inviterName?: string;
  inviterRole?: string;
  role?: string;
  expiresInDays?: number;
  acceptHref?: string;
};

export function InviteEmail({
  name = "Biobele",
  inviterName = "Tolu Adebayo",
  inviterRole = "Super Admin",
  role = "Operations / Support",
  expiresInDays = 7,
  acceptHref = "/setup-account",
}: InviteEmailProps) {
  return (
    <div className="bg-muted sm:bg-card flex min-h-screen items-start justify-center px-5 py-6 sm:items-center sm:p-10">
      <div className="bg-card border-border w-full max-w-[456px] space-y-8 rounded-2xl border p-6 sm:p-9">
        <div className="flex items-center gap-3">
          <img src="/images/Roelit-app-icon.svg" alt="" className="size-12" />
          <span className="text-sm font-medium">Roelit Control Center</span>
        </div>

        <div className="space-y-5">
          <h1 className="text-2xl leading-8 font-semibold tracking-[-0.5px]">
            You&rsquo;ve been invited to Roelit Control Center
          </h1>
          <p className="text-muted-foreground text-sm">
            Hi {name}, {inviterName} ({inviterRole}) has invited you to join the Roelit operations
            team.
          </p>
          <div className="flex items-center gap-2.5 text-xs">
            <span className="text-muted-foreground">Your role:</span>
            <Badge>{role}</Badge>
          </div>
        </div>

        <Button asChild className="h-12 w-full rounded-full text-sm font-medium">
          <Link href={acceptHref}>Accept invite</Link>
        </Button>

        <p className="text-muted-foreground text-[11px]">
          This invite expires in {expiresInDays} days. If you weren&rsquo;t expecting it, you can
          ignore this email.
        </p>
      </div>
    </div>
  );
}
