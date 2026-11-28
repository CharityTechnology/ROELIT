export function AuthHeader({
  title,
  description,
  icon,
}: {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      {icon}
      <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.5px]">{title}</h1>
      {description && <p className="text-muted-foreground text-sm">{description}</p>}
    </div>
  );
}
