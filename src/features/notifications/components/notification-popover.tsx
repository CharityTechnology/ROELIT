"use client";

import * as React from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  unread?: boolean;
  type?: "sos" | "general";
};

const sample: NotificationItem[] = [
  {
    id: "1",
    title: "New SOS on trip TR-98431",
    description: "Rider Amina Okafor pressed SOS near Wuse 2.",
    time: "2 min ago",
    unread: true,
    type: "sos",
  },
  {
    id: "2",
    title: "5 drivers waiting for review",
    description: "Oldest application is 2 days old.",
    time: "18 min ago",
    unread: true,
  },
  {
    id: "3",
    title: "Payout request: ₦184,000",
    description: "Musa Ibrahim requested a cash-out.",
    time: "1 hr ago",
    unread: true,
  },
  {
    id: "4",
    title: "Ticket #2231 escalated",
    description: "“Driver charged more than the app price.”",
    time: "3 hrs ago",
  },
  {
    id: "5",
    title: "New community to review",
    description: "University of Port Harcourt submitted documents.",
    time: "Yesterday",
  },
];

type Filter = "all" | "unread" | "sos";

export function NotificationsPopover({ items = sample }: { items?: NotificationItem[] }) {
  const [list, setList] = React.useState(items);
  const [filter, setFilter] = React.useState<Filter>("all");

  const unreadCount = list.filter((n) => n.unread).length;
  const visible = list.filter((n) =>
    filter === "unread" ? n.unread : filter === "sos" ? n.type === "sos" : true,
  );

  const chips: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "unread", label: `Unread · ${unreadCount}` },
    { key: "sos", label: "SOS" },
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <span className="bg-destructive absolute top-2 right-2 size-2 rounded-full" />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[calc(100vw-2rem)] gap-0 rounded-2xl p-0 sm:w-[360px]"
      >
        <div className="flex items-center justify-between px-4 pt-4">
          <h3 className="text-sm font-semibold">Notifications</h3>
          <button
            type="button"
            onClick={() => setList((l) => l.map((n) => ({ ...n, unread: false })))}
            className="text-[11px] font-semibold underline"
          >
            Mark all as read
          </button>
        </div>

        <div className="flex gap-2 px-4 py-3">
          {chips.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setFilter(c.key)}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-medium",
                filter === c.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <ul className="max-h-[360px] overflow-y-auto">
          {visible.map((n) => (
            <li key={n.id} className={cn("space-y-0.5 px-4 py-3 text-xs", n.unread && "bg-muted")}>
              <p className="font-semibold">{n.title}</p>
              <p className="text-muted-foreground text-[11px]">{n.description}</p>
              <p className="text-muted-foreground text-[10px]">{n.time}</p>
            </li>
          ))}
          {visible.length === 0 && (
            <li className="text-muted-foreground px-4 py-8 text-center text-xs">
              No notifications
            </li>
          )}
        </ul>

        <Link
          href="/notifications"
          className="border-border block border-t py-3 text-center text-xs font-semibold"
        >
          View all notifications
        </Link>
      </PopoverContent>
    </Popover>
  );
}
