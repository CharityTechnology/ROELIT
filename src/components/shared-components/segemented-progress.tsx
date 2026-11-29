import { cn } from "@/lib/utils";

export function SegmentedProgress({
  total,
  value,
  className,
}: {
  total: number;
  value: number;
  className?: string;
}) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      className={cn("flex gap-1", className)}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn("h-0.5 flex-1 rounded-full", i < value ? "bg-foreground" : "bg-border")}
        />
      ))}
    </div>
  );
}
