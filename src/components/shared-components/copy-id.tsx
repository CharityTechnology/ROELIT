"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

export function CopyId({
  value,
  text,
  label = "Copy ID",
}: {
  value: string;
  text?: string;
  label?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be unavailable in insecure contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="text-muted-foreground inline-flex items-center gap-1 text-[10px]"
    >
      {text ?? value}
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
    </button>
  );
}
