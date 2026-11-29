"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type ActionField = {
  name: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
};

export function ActionDialog({
  open,
  onOpenChange,
  title,
  description,
  fields,
  confirmLabel,
  tone = "danger",
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  fields: ActionField[];
  confirmLabel: string;
  tone?: "danger" | "primary";
  onConfirm?: (values: Record<string, string>) => void;
}) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    fields.forEach((f) => (values[f.name] = String(data.get(f.name) ?? "")));
    onConfirm?.(values);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-auto bottom-0 max-w-none translate-y-0 gap-4 rounded-t-3xl rounded-b-none p-5 sm:top-1/2 sm:bottom-auto sm:max-w-sm sm:-translate-y-1/2 sm:rounded-3xl"
      >
        <DialogHeader className="space-y-1.5 text-left">
          <div className="flex items-start justify-between">
            <DialogTitle className="text-sm font-semibold">{title}</DialogTitle>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="border-border flex size-6 items-center justify-center rounded-full border"
              >
                <X className="size-3" />
              </button>
            </DialogClose>
          </div>
          <DialogDescription className="text-[10px]">{description}</DialogDescription>
        </DialogHeader>

        <form key={String(open)} onSubmit={handleSubmit} className="space-y-4">
          {fields.map((f) => (
            <div key={f.name} className="space-y-1.5">
              <label htmlFor={f.name} className="text-[10px] font-semibold">
                {f.label}
              </label>
              <textarea
                id={f.name}
                name={f.name}
                rows={2}
                defaultValue={f.defaultValue}
                placeholder={f.placeholder}
                className="bg-muted placeholder:text-muted-foreground w-full resize-none rounded-lg px-3 py-2 text-[11px] outline-none"
              />
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-9 rounded-full text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={cn(
                "h-9 rounded-full text-xs",
                tone === "danger" && "bg-destructive hover:bg-destructive/90 text-white",
              )}
            >
              {confirmLabel}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
