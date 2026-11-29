import type { LucideIcon } from "lucide-react";

export function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 text-[11px]">
      <Icon className="text-muted-foreground size-4 shrink-0" />
      <span className="text-muted-foreground flex-1">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
