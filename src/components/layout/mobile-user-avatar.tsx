export function MobileUserAvatar({ initials = "BO" }: { initials?: string }) {
  return (
    <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-full text-[11px] font-semibold lg:hidden">
      {initials}
    </span>
  );
}
