function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function PersonCell({ name, sub }: { name: string; sub?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="bg-success/10 text-chart-1 dark:text-success flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
        {initialsOf(name)}
      </span>
      <div>
        <p className="font-semibold">{name}</p>
        {sub && <p className="text-muted-foreground text-[10px]">{sub}</p>}
      </div>
    </div>
  );
}
