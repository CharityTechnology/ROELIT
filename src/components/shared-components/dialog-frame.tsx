"use client";

import { X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function DialogFrame({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="gap-5 rounded-3xl p-6 sm:max-w-md">
        <DialogHeader className="space-y-1.5 text-left">
          <div className="flex items-start justify-between gap-3">
            <DialogTitle className="text-sm font-semibold">{title}</DialogTitle>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="border-border flex size-7 shrink-0 items-center justify-center rounded-full border"
              >
                <X className="size-3.5" />
              </button>
            </DialogClose>
          </div>
          <DialogDescription className="text-[11px]">{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
