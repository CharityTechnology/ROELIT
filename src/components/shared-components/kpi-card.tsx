import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiCard({
  icon: Icon,
  label,
  value,
  change,
  period,
  trend = "up",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  change: string;
  period: string;
  trend?: "up" | "down";
}) {
  return (
    <div className="bg-card space-y-4 rounded-2xl p-5">
      <div className="flex items-center gap-3 text-xs">
        <span className="bg-muted flex size-8 items-center justify-center rounded-lg">
          <Icon className="size-4" />
        </span>
        {label}
      </div>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-muted-foreground text-[11px]">
        <span
          className={cn(
            "font-semibold",
            trend === "up" ? "text-chart-1 dark:text-success" : "text-destructive",
          )}
        >
          {change}
        </span>{" "}
        {period}
      </p>
    </div>
  );
}
