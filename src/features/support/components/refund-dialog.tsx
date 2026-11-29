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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Conversation } from "../types";

const refundTypes = ["Partial refund", "Full refund"];

export function RefundDialog({
  item,
  open,
  onOpenChange,
  onConfirm,
}: {
  item: Conversation | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onConfirm?: (v: { type: string; amount: string; reason: string }) => void;
}) {
  const [type, setType] = React.useState(refundTypes[0]);
  const [amount, setAmount] = React.useState("₦1,350");
  const [reason, setReason] = React.useState("Driver ended the trip late");

  if (!item) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onConfirm?.({ type, amount, reason });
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
            <DialogTitle className="text-sm font-semibold">Issue a refund</DialogTitle>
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
          <DialogDescription className="text-[10px]">
            Request {item.ref} · {item.name} paid {item.ride.charged.split(" · ")[0]} by{" "}
            {item.ride.charged.includes("Card") ? "card" : "cash"} for trip {item.ride.id}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold">Refund type</label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="bg-muted h-9 w-full rounded-lg border-transparent text-[11px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {refundTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="amount" className="text-[10px] font-semibold">
              Amount to refund
            </label>
            <input
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-muted h-9 w-full rounded-lg px-3 text-[11px] outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reason" className="text-[10px] font-semibold">
              Reason
            </label>
            <input
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="bg-muted h-9 w-full rounded-lg px-3 text-[11px] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-9 rounded-full text-xs"
            >
              Cancel
            </Button>
            <Button type="submit" className="h-9 rounded-full text-xs">
              Refund {amount}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
