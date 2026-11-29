import { cn } from "@/lib/utils";

export type ActivityItem = {
  id: string;
  actor?: string;
  text: string;
  time: string;
  muted?: boolean;
  tone?: "danger";
};

export function ActivityTimeline({ items }: { items: ActivityItem[] }) {
  return (
    <ol className="space-y-3.5">
      {items.map((e) => (
        <li key={e.id} className="flex gap-3">
          <span
            className={cn(
              "mt-1.5 size-1.5 shrink-0 rounded-full",
              e.tone === "danger"
                ? "bg-destructive"
                : e.muted
                  ? "bg-muted-foreground/40"
                  : "bg-foreground",
            )}
          />
          <div>
            <p className="text-[11px]">
              {e.actor && (
                <>
                  <span className="font-semibold">{e.actor}</span>{" "}
                </>
              )}
              {e.text}
            </p>
            <p className="text-muted-foreground text-[10px]">{e.time}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
