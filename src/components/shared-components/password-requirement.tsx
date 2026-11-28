import { Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type Requirement = { label: string; met: boolean };

export function PasswordRequirements({
  requirements,
  className,
}: {
  requirements: Requirement[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2", className)}>
      {requirements.map(({ label, met }) => (
        <li
          key={label}
          className={cn(
            "flex items-center gap-2 text-xs",
            met ? "text-success" : "text-muted-foreground",
          )}
        >
          {met ? <Check className="size-3.5" /> : <Info className="size-3.5" />}
          <span className="sr-only">{met ? "Met:" : "Not met:"}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}
