"use client";

import {
  Banknote,
  CalendarClock,
  Car,
  CreditCard,
  Mail,
  Phone,
  Tag,
  TriangleAlert,
  User,
  History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Conversation } from "../types";

function Line({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-[11px]">
      <span className="text-muted-foreground flex items-center gap-2">
        <Icon className="size-3.5" />
        {label}
      </span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-border space-y-3 border-t px-5 py-4">
      <h3 className="text-[11px] font-semibold">{title}</h3>
      {children}
    </section>
  );
}

export function DetailsDrawer({
  item,
  open,
  onOpenChange,
  onCallDriver,
  onMessageDriver,
}: {
  item: Conversation | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onCallDriver?: () => void;
  onMessageDriver?: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-sm">
        {item && (
          <>
            <div className="p-5 pb-4">
              <div className="bg-muted flex items-center gap-3 rounded-xl p-3">
                <span className="bg-success/10 text-chart-1 dark:text-success flex size-9 items-center justify-center rounded-full text-[11px] font-semibold">
                  {item.initials}
                </span>
                <div className="space-y-0.5">
                  <SheetDescription className="text-[10px]">
                    {item.ref} · {item.category}
                  </SheetDescription>
                  <SheetTitle className="flex items-center gap-2 text-sm">
                    {item.name}
                    <StatusBadge tone={item.tone}>{item.status}</StatusBadge>
                  </SheetTitle>
                  <p className="text-muted-foreground text-[10px]">
                    {item.role} · Opened {item.opened}
                  </p>
                </div>
              </div>
            </div>

            <Group title="Request">
              <Line icon={Tag} label="Category" value={item.category} />
              <Line icon={TriangleAlert} label="Issue" value={item.issue} />
              <Line icon={CalendarClock} label="Opened" value={item.opened} />
              <Line icon={User} label="Assigned to" value={item.assigned} />
            </Group>

            <Group title={`Trip ${item.ride.id}`}>
              <Line icon={Car} label="Driver" value={item.ride.driver} />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCallDriver}
                  className="h-7 rounded-full text-[10px]"
                >
                  Call driver
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onMessageDriver}
                  className="h-7 rounded-full text-[10px]"
                >
                  Message driver
                </Button>
              </div>
              <Line icon={Banknote} label="Quoted fare" value={item.ride.quoted} />
              <Line icon={CreditCard} label="Charged" value={item.ride.charged} />
            </Group>

            <Group title="Requester">
              <Line icon={Phone} label="Phone number" value={item.phone} />
              <Line icon={Mail} label="Email address" value={item.email} />
              <Line icon={History} label="Earlier requests" value={item.earlier} />
            </Group>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
