"use client";

import { X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { CopyId } from "@/components/shared-components/copy-id";

export function DetailSheet({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 rounded-3xl p-0 data-[side=right]:top-3 data-[side=right]:right-3 data-[side=right]:bottom-3 data-[side=right]:h-auto data-[side=right]:w-full data-[side=right]:sm:max-w-[520px]"
      >
        <SheetTitle className="sr-only">{title}</SheetTitle>
        <SheetDescription className="sr-only">{description}</SheetDescription>

        <div className="flex-1 overflow-y-auto px-6 pb-4">
          <div className="flex justify-end pt-4">
            <SheetClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="border-border flex size-9 items-center justify-center rounded-full border"
              >
                <X className="size-4" />
              </button>
            </SheetClose>
          </div>
          {children}
        </div>

        {footer && (
          <div className="border-border grid auto-cols-fr grid-flow-col gap-3 border-t px-6 py-4">
            {footer}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function DetailHeader({
  name,
  badge,
  idText,
  copyValue,
  copyLabel,
  subtitle,
}: {
  name: string;
  badge: React.ReactNode;
  idText: string;
  copyValue: string;
  copyLabel: string;
  subtitle: string;
}) {
  return (
    <div className="bg-muted mt-1 mb-4 flex items-center gap-4 rounded-2xl p-4">
      <span className="bg-success/10 text-chart-1 dark:text-success flex size-14 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
        {initialsOf(name)}
      </span>
      <div className="space-y-1">
        <CopyId value={copyValue} text={idText} label={copyLabel} />
        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          {name}
          {badge}
        </p>
        <p className="text-muted-foreground text-[10px]">{subtitle}</p>
      </div>
    </div>
  );
}
