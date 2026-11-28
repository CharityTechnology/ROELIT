"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function OtpInput({
  length = 6,
  name = "code",
  onChange,
  className,
}: {
  length?: number;
  name?: string;
  onChange?: (code: string) => void;
  className?: string;
}) {
  const [values, setValues] = React.useState<string[]>(Array(length).fill(""));
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  function update(next: string[]) {
    setValues(next);
    onChange?.(next.join(""));
  }

  function handleChange(i: number, v: string) {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...values];
    next[i] = digit;
    update(next);
    if (digit && i < length - 1) refs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !values[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!text) return;
    const next = Array(length).fill("");
    text.split("").forEach((c, i) => (next[i] = c));
    update(next);
    refs.current[Math.min(text.length, length - 1)]?.focus();
  }

  return (
    <div className={cn("flex gap-3", className)} onPaste={handlePaste}>
      <input type="hidden" name={name} value={values.join("")} />
      {values.map((v, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={v}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          inputMode="numeric"
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          className="border-border bg-card focus:border-ring focus:ring-ring/20 size-11 rounded-xl border text-center text-base font-semibold outline-none focus:ring-2"
        />
      ))}
    </div>
  );
}
