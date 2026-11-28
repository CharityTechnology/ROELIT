import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "bg-success/10 text-success inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold",
        className,
      )}
      {...props}
    />
  );
}
