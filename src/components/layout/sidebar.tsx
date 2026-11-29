"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, settingsHref, type NavItem } from "@/config/nav";
import { UserCard } from "./user-card";

function NavLink({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const pathname = usePathname();
  const active = pathname.startsWith(item.href);
  const [open, setOpen] = useState(active);
  const Icon = item.icon;

  const base =
    "flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors";
  const state = active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted";

  if (collapsed || !item.children) {
    return (
      <Link
        href={item.href}
        title={item.label}
        className={cn(base, state, collapsed && "justify-center px-0")}
      >
        <Icon className="size-[18px]" />
        {!collapsed && item.label}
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
  collapsed = false,
  onToggle,
}: {
  userName?: string;
  userRole?: string;
  collapsed?: boolean;
  onToggle?: () => void;
}) {
  return (
    <div className="bg-sidebar flex h-full flex-col rounded-3xl p-4">
      <div
        className={cn(
          "pb-6",
          collapsed ? "flex flex-col items-center gap-3" : "flex items-center gap-3 px-1",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/Roelit-app-icon.svg" alt="Roelit" className="size-9" />
        {!collapsed && (
          <div className="flex-1 leading-tight">
            <p className="text-sm font-semibold">Roelit</p>
            <p className="text-muted-foreground text-[11px]">Control Center</p>
          </div>
        )}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="border-border flex size-8 items-center justify-center rounded-lg border"
          >
            {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1">
        {mainNav.map((item) => (
          <NavLink key={item.href} item={item} collapsed={collapsed} />
        ))}
      </nav>

      <div className="space-y-3">
        <Link
          href={settingsHref}
          title="Settings"
          className={cn(
            "flex h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-medium",
            collapsed && "justify-center px-0",
          )}
        >
          <Settings className="size-[18px]" />
          {!collapsed && "Settings"}
        </Link>
        <UserCard name={userName} role={userRole} compact={collapsed} />
      </div>
    </div>
  );
}
