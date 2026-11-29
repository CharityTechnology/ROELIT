import { cn } from "@/lib/utils";

export type LiveStat = {
  label: string;
  value: string;
  change: string;
  period: string;
  good?: boolean;
};

export function LiveStats({ stats }: { stats: LiveStat[] }) {
  return (
    <div className="bg-card grid grid-cols-2 rounded-2xl lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={cn(
            "space-y-1.5 p-5",
            i % 2 === 1 && "border-border border-l",
            i >= 2 && "border-border border-t lg:border-t-0",
            i >= 1 && "lg:border-border lg:border-l",
          )}
        >
          <p className="text-muted-foreground text-[11px]">{s.label}</p>
          <p className="text-xl font-semibold whitespace-nowrap">{s.value}</p>
          <p className="text-[11px] whitespace-nowrap">
            <span
              className={cn(
                "font-semibold",
                s.good === false ? "text-destructive" : "text-chart-1 dark:text-success",
              )}
            >
              {s.change}
            </span>{" "}
            <span className="text-muted-foreground">{s.period}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
