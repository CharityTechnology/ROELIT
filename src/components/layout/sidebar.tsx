"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, settingsHref, type NavItem } from "@/config/nav";
import { UserCard } from "./user-card";

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const active = pathname.startsWith(item.href);
  const [open, setOpen] = useState(active);
  const Icon = item.icon;

  const base =
    "flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors";
  const state = active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted";

  if (!item.children) {
    return (
      <Link href={item.href} className={cn(base, state)}>
        <Icon className="size-[18px]" />
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} className={cn(base, state)}>
        <Icon className="size-[18px]" />
        <span className="flex-1 text-left">{item.label}</span>
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="mt-1 space-y-1 pl-10">
          {item.children.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={cn(
                "block rounded-lg px-3 py-2 text-[13px]",
                pathname === c.href
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar({
  userName = "Biobele Owen",
  userRole = "Super Admin",
  onCollapse,
}: {
  userName?: string;
  userRole?: string;
  onCollapse?: () => void;
}) {
  return (
    <div className="bg-sidebar flex h-full flex-col rounded-3xl p-4">
      <div className="flex items-center gap-3 px-1 pb-6">
        <img src="images/Roelit-app-icon.svg" alt="Roelit" className="size-9" />
        <div className="flex-1 leading-tight">
          <p className="text-sm font-semibold">Roelit</p>
          <p className="text-muted-foreground text-[11px]">Control Center</p>
        </div>
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse sidebar"
          className="border-border flex size-8 items-center justify-center rounded-lg border"
        >
          <ChevronLeft className="size-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {mainNav.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      <div className="space-y-3">
        <Link
          href={settingsHref}
          className="flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium"
        >
          <Settings className="size-[18px]" />
          Settings
        </Link>
        <UserCard name={userName} role={userRole} />
      </div>
    </div>
  );
}
