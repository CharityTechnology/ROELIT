"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { TabBar, type TabItem } from "@/components/shared-components/list-toolbar";
import { useCommunities } from "@/features/communities/hooks/use-communities";
import { communities as mockCommunities } from "@/features/communities/mock-data";
import { isVerified } from "@/features/communities/utils";
import type { Community } from "@/features/communities/types";
import { reviewColumns, verifiedColumns } from "@/features/communities/components/community-column";
import { CommunitiesSection } from "@/features/communities/components/community-section";
import { CommunityDetailDrawer } from "@/features/communities/components/community-detail-drawer";
import { CommunityReviewDrawer } from "@/features/communities/components/community-review-drawer";

type Tab = "pending" | "verified" | "unsuccessful" | "all";

const tabStatus: Record<Exclude<Tab, "all">, string> = {
  pending: "pending",
  verified: "verified",
  unsuccessful: "unsuccessful",
};

const sectionCopy: Record<Tab, { noun: string; empty: string }> = {
  pending: { noun: "communities waiting for review", empty: "Nothing waiting for review" },
  verified: { noun: "verified communities", empty: "No verified communities yet" },
  unsuccessful: { noun: "unsuccessful communities", empty: "No unsuccessful communities" },
  all: { noun: "communities", empty: "No communities found" },
};

export default function Page() {
  const { communities, verify, decline } = useCommunities(mockCommunities);

  const [tab, setTab] = React.useState<Tab>("pending");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = React.useState(false);
  const [detailOpen, setDetailOpen] = React.useState(false);

  const selected = communities.find((c) => c.id === selectedId) ?? null;

  const countOf = (status: string) =>
    communities.filter((c) => c.status.toLowerCase() === status).length;

  const tabs: TabItem<Tab>[] = [
    { key: "pending", label: "Pending review", count: countOf("pending") },
    { key: "verified", label: "Verified", count: countOf("verified") },
    { key: "unsuccessful", label: "Unsuccessful", count: countOf("unsuccessful") },
    { key: "all", label: "All" },
  ];

  const rows =
    tab === "all"
      ? communities
      : communities.filter((c) => c.status.toLowerCase() === tabStatus[tab]);

  function open(c: Community) {
    setSelectedId(c.id);
    if (isVerified(c.status)) setDetailOpen(true);
    else setReviewOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Communities"
          subtitle="Schools, churches, estates, companies and associations on Roelit. Verify new ones before members can join."
        />
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          <Download className="size-3.5" />
          Export
        </Button>
      </div>

      <div className="bg-card overflow-hidden rounded-2xl">
        <TabBar tabs={tabs} value={tab} onChange={setTab} />

        <CommunitiesSection
          key={tab}
          rows={rows}
          columns={tab === "verified" ? verifiedColumns(open) : reviewColumns(open)}
          noun={sectionCopy[tab].noun}
          emptyTitle={sectionCopy[tab].empty}
        />
      </div>

      <CommunityReviewDrawer
        open={reviewOpen}
        onOpenChange={setReviewOpen}
        community={selected}
        onVerify={verify}
        onDecline={decline}
      />

      <CommunityDetailDrawer open={detailOpen} onOpenChange={setDetailOpen} community={selected} />
    </div>
  );
}
