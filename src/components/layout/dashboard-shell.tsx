"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div className="bg-card dark:bg-background min-h-screen lg:flex lg:gap-4 lg:p-4">
      <aside
        className={cn(
          "sticky top-4 hidden h-[calc(100vh-2rem)] shrink-0 transition-[width] duration-200 lg:block",
          collapsed ? "w-20" : "w-60"
        )}
      >
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
        />
      </aside>
      <div className="bg-background min-w-0 flex-1 space-y-6 p-4 lg:rounded-3xl lg:p-6">
        <Topbar />
        {children}
      </div>
    </div>
  );
}