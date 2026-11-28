import { cn } from "@/lib/utils";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function UserChip({
  name,
  role,
  className,
}: {
  name: string;
  role?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="bg-success/10 text-success flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
        {getInitials(name)}
      </div>
      <div className="leading-tight">
        <p className="text-xs font-semibold">{name}</p>
        {role && <p className="text-muted-foreground text-[11px]">{role}</p>}
      </div>
    </div>
  );
}
