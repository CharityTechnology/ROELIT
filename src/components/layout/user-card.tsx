"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Bell, EllipsisVertical, LogOut, Moon, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { LogoutDialog } from "@/features/auth/components/logout-dialog";
import { cn } from "@/lib/utils";

export function UserCard({
  name,
  role,
  email = "biobele.owen@roelit.com",
  compact = false,
  onLogout,
}: {
  name: string;
  role: string;
  email?: string;
  compact?: boolean;
  onLogout?: () => void;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [logoutOpen, setLogoutOpen] = React.useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              "bg-success/10 flex w-full items-center rounded-2xl text-left outline-none",
              compact ? "justify-center p-2" : "gap-3 p-3",
            )}
          >
            <span className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
              {initials}
            </span>
            {!compact && (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold">{name}</span>
                  <span className="text-muted-foreground block truncate text-[11px]">{role}</span>
                </span>
                <EllipsisVertical className="text-muted-foreground size-4" />
              </>
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side={compact ? "right" : "top"}
          align={compact ? "end" : "start"}
          sideOffset={8}
          className="w-60 rounded-2xl p-2"
        >
          <div className="px-2 py-2">
            <p className="text-xs font-semibold">{name}</p>
            <p className="text-muted-foreground text-[11px]">{email}</p>
          </div>
          <DropdownMenuSeparator />

          <DropdownMenuItem asChild className="gap-3 rounded-lg px-2 py-2.5 text-xs">
            <Link href="/settings">
              <User className="size-4" />
              My profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="gap-3 rounded-lg px-2 py-2.5 text-xs">
            <Link href="/settings">
              <Bell className="size-4" />
              Notification preferences
            </Link>
          </DropdownMenuItem>

          <div className="flex items-center gap-3 px-2 py-2.5 text-xs">
            <Moon className="size-4" />
            <span className="flex-1">Dark mode</span>
            <Switch
              checked={resolvedTheme === "dark"}
              onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
            />
          </div>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => setLogoutOpen(true)}
            className="text-destructive focus:text-destructive gap-3 rounded-lg px-2 py-2.5 text-xs"
          >
            <LogOut className="size-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <LogoutDialog open={logoutOpen} onOpenChange={setLogoutOpen} onConfirm={onLogout} />
    </>
  );
}
