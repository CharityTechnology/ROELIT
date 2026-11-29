import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  warning: { box: "bg-warning/10", icon: "text-warning" },
  danger: { box: "bg-destructive/10", icon: "text-destructive" },
  info: { box: "bg-blue-500/10", icon: "text-blue-600 dark:text-blue-400" },
};

export function Callout({
  tone = "warning",
  children,
}: {
  tone?: keyof typeof tones;
  children: React.ReactNode;
}) {
  return (
    <div role="note" className={cn("flex gap-2 rounded-xl p-3 text-[11px]", tones[tone].box)}>
      <Info className={cn("mt-0.5 size-3.5 shrink-0", tones[tone].icon)} />
      <p>{children}</p>
    </div>
  );
}
