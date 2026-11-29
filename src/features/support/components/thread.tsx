"use client";

import * as React from "react";
import { ArrowLeft, ArrowUp, Car, ChevronDown, Paperclip, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "@/components/shared-components/status-badge";
import { cn } from "@/lib/utils";
import type { Conversation } from "../types";

const staff = ["Biobele Owen", "Tolu Adebayo", "Unassigned"];

export function Thread({
  conversation,
  onBack,
  onResolve,
  onReopen,
  onAssign,
  onDetails,
  onSend,
  onAction,
}: {
  conversation: Conversation;
  onBack: () => void;
  onResolve: () => void;
  onReopen: () => void;
  onAssign: (name: string) => void;
  onDetails: () => void;
  onSend: (text: string, mode: "reply" | "note") => void;
  onAction?: () => void;
}) {
  const [mode, setMode] = React.useState<"reply" | "note">("reply");
  const [text, setText] = React.useState("");
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [conversation.messages.length, conversation.id]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim(), mode);
    setText("");
  }

  const c = conversation;
  const first = c.name.split(" ")[0];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-border flex flex-wrap items-center gap-3 border-b p-4">
        <button type="button" onClick={onBack} aria-label="Back" className="lg:hidden">
          <ArrowLeft className="size-4" />
        </button>
        <span className="bg-success/10 text-chart-1 dark:text-success flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
          {c.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs font-semibold">
            {c.name}
            {c.resolved ? (
              <StatusBadge tone="success">Resolved</StatusBadge>
            ) : c.assigned === "Unassigned" ? (
              <StatusBadge tone="warning">New</StatusBadge>
            ) : (
              <StatusBadge tone={c.tone}>{c.status}</StatusBadge>
            )}
          </p>
          <p className="text-muted-foreground truncate text-[10px]">
            {c.role} · {c.ref} · {c.category} · Opened {c.opened}
          </p>
        </div>

        {!c.resolved && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="border-border flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[10px]"
              >
                <span className="text-muted-foreground">Assigned to</span>
                <span className="font-medium">{c.assigned}</span>
                <ChevronDown className="size-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 rounded-xl p-1">
              {staff.map((s) => (
                <DropdownMenuItem
                  key={s}
                  onSelect={() => onAssign(s)}
                  className="rounded-lg px-2 py-2 text-xs"
                >
                  {s}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {c.resolved ? (
          <Button
            type="button"
            variant="outline"
            onClick={onReopen}
            className="h-8 rounded-lg text-[11px]"
          >
            Reopen
          </Button>
        ) : (
          <Button type="button" onClick={onResolve} className="h-8 rounded-lg text-[11px]">
            Mark as resolved
          </Button>
        )}
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        <div className="border-border flex items-center gap-3 rounded-xl border p-3 text-[10px]">
          <Car className="text-muted-foreground size-4 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-muted-foreground">Attached ride · {c.ride.id}</p>
            <p className="font-semibold">{c.ride.route}</p>
            <p className="text-muted-foreground truncate">
              {c.ride.when} · {c.ride.driver}
            </p>
          </div>
          <button type="button" onClick={onDetails} className="font-semibold underline">
            View details
          </button>
        </div>

        {c.messages.map((m) =>
          m.from === "note" ? (
            <div key={m.id} className="bg-warning/10 space-y-1 rounded-xl p-3 text-[11px]">
              <p className="text-warning flex items-center gap-1.5 text-[10px] font-semibold">
                <TriangleAlert className="size-3" />
                Internal note · only staff can see this
              </p>
              <p>{m.text}</p>
              <p className="text-muted-foreground text-[9px]">
                {m.name} · {m.time}
              </p>
            </div>
          ) : (
            <div
              key={m.id}
              className={cn(
                "flex flex-col gap-1",
                m.from === "agent" ? "items-end" : "items-start",
              )}
            >
              <span className="text-muted-foreground text-[9px] font-semibold">{m.name}</span>
              <div
                className={cn(
                  "max-w-[85%] rounded-xl px-3 py-2 text-[11px] sm:max-w-[70%]",
                  m.from === "agent" ? "bg-primary text-primary-foreground" : "bg-muted",
                )}
              >
                {m.text}
                <p className="mt-1 text-[9px] opacity-60">{m.time}</p>
              </div>
            </div>
          ),
        )}

        {c.resolved && (
          <p className="bg-muted text-muted-foreground rounded-lg px-3 py-2 text-center text-[10px]">
            This request is resolved. If {first} replies within 7 days, it reopens and comes back to
            you.
          </p>
        )}
        <div ref={endRef} />
      </div>

      {!c.resolved && (
        <form onSubmit={submit} className="border-border space-y-2 border-t p-4">
          <div className="flex items-center justify-between">
            <div className="bg-muted flex gap-1 rounded-lg p-1 text-[10px]">
              {(["reply", "note"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded-md px-3 py-1 font-medium",
                    mode === m ? "bg-card shadow-sm" : "text-muted-foreground",
                  )}
                >
                  {m === "reply" ? "Reply" : "Internal note"}
                </button>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={onAction}
              className="h-7 rounded-full text-[10px]"
            >
              {c.action}
            </Button>
          </div>

          <div
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2",
              mode === "note" ? "bg-warning/10" : "bg-muted",
            )}
          >
            <Paperclip className="text-muted-foreground size-4 shrink-0" />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                mode === "note" ? "Write a note only staff can see" : `Reply to ${first}...`
              }
              className="placeholder:text-muted-foreground flex-1 bg-transparent text-[11px] outline-none"
            />
            <button
              type="submit"
              aria-label="Send"
              className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-full"
            >
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
