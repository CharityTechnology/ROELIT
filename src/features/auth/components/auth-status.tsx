import { Ban, CircleCheck, Clock, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  success: { Icon: CircleCheck, style: "bg-success/10 text-success" },
  warning: { Icon: Clock, style: "bg-warning/10 text-warning" },
  danger: { Icon: Ban, style: "bg-destructive/10 text-destructive" },
  info: { Icon: Mail, style: "bg-success/10 text-success" },
};

export function AuthStatus({
  tone,
  title,
  description,
  children,
}: {
  tone: keyof typeof tones;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  const { Icon, style } = tones[tone];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className={cn("flex size-10 items-center justify-center rounded-full", style)}>
          <Icon className="size-5" />
        </div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
      {children}
    </div>
  );
}

