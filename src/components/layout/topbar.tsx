"use client";

import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AddStaffDialog } from "@/features/overview/components/add-staff-dialog";
import { NotificationsPopover } from "@/features/notifications/components/notification-popover";
import { DateRangePicker } from "@/features/overview/components/date-range-picker";
import { Sidebar } from "./sidebar";
import { ThemeToggle } from "./theme-toggle";
import { MobileUserAvatar } from "./mobile-user-avatar";

export function Topbar() {
  return (
    <header className="space-y-4 lg:space-y-0">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="size-9 rounded-lg lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-3">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Sidebar />
          </SheetContent>
        </Sheet>

        <div className="border-border bg-card hidden h-10 max-w-sm flex-1 items-center gap-2 rounded-xl border px-3 md:flex">
          <Search className="text-muted-foreground size-4" />
          <input
            placeholder="Search trips, riders, drivers, tickets..."
            className="placeholder:text-muted-foreground flex-1 bg-transparent text-xs outline-none"
          />
          <kbd className="text-muted-foreground bg-muted rounded px-1.5 text-[10px]">⌘K</kbd>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <DateRangePicker />
            <ThemeToggle />
          </div>
          <NotificationsPopover />
          <div className="hidden lg:block">
            <AddStaffDialog />
          </div>
          <MobileUserAvatar />
        </div>
      </div>
    </header>
  );
}
