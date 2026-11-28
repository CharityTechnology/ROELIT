import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function QueueCard({
  icon: Icon,
  tint,
  title,
  count,
  note,
  action,
  onAction,
}: {
  icon: LucideIcon;
  tint: string;
  title: string;
  count: number;
  note: string;
  action: string;
  onAction?: () => void;
}) {
  return (
    <div className="bg-card space-y-3 rounded-2xl p-4">
      <div className="flex items-center gap-3 text-xs">
        <span className={cn("flex size-8 items-center justify-center rounded-lg", tint)}>
          <Icon className="size-4" />
        </span>
        {title}
      </div>
      <p className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold">{count}</span>
        <span className="text-muted-foreground text-[11px]">{note}</span>
      </p>
      <Button variant="outline" onClick={onAction} className="h-8 w-full rounded-full text-xs">
        {action}
      </Button>
    </div>
  );
}
