"use client";

import { toast } from "sonner";
import { CircleCheck } from "lucide-react";

export function notifySuccess({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  toast(title, {
    description,
    icon: <CircleCheck className="text-success size-5" />,
    action: actionLabel ? { label: actionLabel, onClick: () => onAction?.() } : undefined,
    classNames: {
      toast: "!bg-[#1B1F38] !text-white !border-transparent !rounded-xl !p-4 !gap-3",
      title: "!text-xs !font-semibold",
      description: "!text-[11px] !text-white/70",
      actionButton: "!bg-transparent !text-white !underline !text-xs !font-semibold",
    },
  });
}
