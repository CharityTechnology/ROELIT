"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared-components/page-header";
import { TabBar, type TabItem } from "@/components/shared-components/list-toolbar";
import { usePlatformRules } from "@/features/settings/hooks/use-platform-rule";
import { useStaff } from "@/features/settings/hooks/use-staffs";
import { staff as mockStaff } from "@/features/settings/mock-data";
import { defaultRules } from "@/features/settings/rules";
import { roleDefinitions } from "@/features/settings/roles";
import { PlatformRulesForm } from "@/features/settings/components/platform-rules-form";
import { StaffDrawer } from "@/features/settings/components/staff-drawer";
import { StaffSection } from "@/features/settings/components/satff-section";

type Tab = "rules" | "staff" | "roles" | "notifications" | "audit";

const tabs: TabItem<Tab>[] = [
  { key: "rules", label: "Platform rules" },
  { key: "staff", label: "Staff" },
  { key: "roles", label: "Roles & permissions" },
  { key: "notifications", label: "Notifications" },
  { key: "audit", label: "Audit log" },
];

export default function Page() {
  const { rules, save } = usePlatformRules(defaultRules);
  const { staff, changeRole, deactivate, reactivate } = useStaff(mockStaff);

  const [tab, setTab] = React.useState<Tab>("rules");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const selected = staff.find((m) => m.id === selectedId) ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Set the rules Roelit runs on, manage staff access and see who changed what."
      />

      <TabBar tabs={tabs} value={tab} onChange={setTab} className="px-0 pt-0" />

      {tab === "rules" && <PlatformRulesForm rules={rules} onSave={save} />}

      {tab === "staff" && (
        <StaffSection
          rows={staff}
          onEdit={(m) => {
            setSelectedId(m.id);
            setDrawerOpen(true);
          }}
        />
      )}

      {tab !== "rules" && tab !== "staff" && (
        <div className="bg-card flex flex-col items-center gap-1.5 rounded-2xl px-5 py-24 text-center">
          <p className="text-xs font-semibold">{tabs.find((t) => t.key === tab)?.label}</p>
          <p className="text-muted-foreground max-w-xs text-[11px]">
            This section hasn’t been designed yet.
          </p>
        </div>
      )}

      <StaffDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        member={selected}
        roles={roleDefinitions}
        onSave={changeRole}
        onDeactivate={deactivate}
        onReactivate={reactivate}
      />
    </div>
  );
}
