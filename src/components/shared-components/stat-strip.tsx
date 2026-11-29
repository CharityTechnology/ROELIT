export function StatStrip({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mb-2 grid grid-cols-4 gap-3 px-1 pb-2">
      {items.map((s) => (
        <div key={s.label}>
          <dt className="text-muted-foreground text-[10px]">{s.label}</dt>
          <dd className="text-xs font-semibold">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
