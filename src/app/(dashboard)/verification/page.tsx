"use client";

import * as React from "react";
import { ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { useApplicants } from "@/features/verification/hooks/use-applicants";
import { verificationApplicants } from "@/features/verification/mock-data";
import { defaultRules } from "@/features/verification/rules";
import type { ApplicantStatus, VerificationRules } from "@/features/verification/types";
import { cityOf } from "@/features/verification/utils";
import { ReviewDrawer } from "@/features/verification/components/review-drawer";
import { VerificationRulesSheet } from "@/features/verification/components/verification-rule-sheet";
import { VerificationTable } from "@/features/verification/components/verification-table";
import {
  VerificationToolbar,
  type VerificationTab,
} from "@/features/verification/components/verification-toolbar";

const tabStatus: Record<Exclude<VerificationTab, "All">, ApplicantStatus> = {
  New: "Pending",
  "In review": "In review",
  "Info requested": "Info requested",
  Rejected: "Rejected",
};

const statusOptions: ApplicantStatus[] = [
  "Pending",
  "In review",
  "Info requested",
  "Rejected",
  "Verified",
];
const vehicleOptions = ["Car", "Bike"];
const submittedWindows: Record<string, number> = { Today: 0, "Last 7 days": 7, "Last 30 days": 30 };
const cityOptions = ["Abuja", "Lagos", "Port Harcourt"];

export default function Page() {
  const { applicants, decideDocument, approve, reject, requestInfo } =
    useApplicants(verificationApplicants);

  const [tab, setTab] = React.useState<VerificationTab>("All");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [vehicle, setVehicle] = React.useState<string[]>([]);
  const [submitted, setSubmitted] = React.useState<string[]>(["Last 7 days"]);
  const [city, setCity] = React.useState<string[]>(["Abuja"]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const selected = applicants.find((a) => a.id === selectedId) ?? null;

  const [rules, setRules] = React.useState<VerificationRules>(defaultRules);
  const [rulesOpen, setRulesOpen] = React.useState(false);

  const isEmpty = applicants.length === 0;

  const counts: Record<VerificationTab, number> = {
    All: applicants.length,
    New: applicants.filter((a) => a.status === "Pending").length,
    "In review": applicants.filter((a) => a.status === "In review").length,
    "Info requested": applicants.filter((a) => a.status === "Info requested").length,
    Rejected: applicants.filter((a) => a.status === "Rejected").length,
  };

  const q = query.trim().toLowerCase();
  const maxDays = submitted.length ? Math.max(...submitted.map((s) => submittedWindows[s])) : null;

  const filtered = applicants.filter((a) => {
    const matchesQuery =
      !q || `${a.name} ${a.personal.phone} ${a.driverId}`.toLowerCase().includes(q);
    const matchesTab = tab === "All" || a.status === tabStatus[tab];
    const matchesStatus = status.length === 0 || status.includes(a.status);
    const matchesVehicle =
      vehicle.length === 0 || vehicle.some((v) => a.vehicle.type.startsWith(v));
    const matchesSubmitted = maxDays === null || a.appliedDaysAgo <= maxDays;
    const matchesCity = city.length === 0 || city.includes(cityOf(a));
    return (
      matchesQuery &&
      matchesTab &&
      matchesStatus &&
      matchesVehicle &&
      matchesSubmitted &&
      matchesCity
    );
  });

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  function clearAll() {
    setQuery("");
    setStatus([]);
    setVehicle([]);
    setSubmitted([]);
    setCity([]);
    setTab("All");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Driver verification"
          subtitle="Review new drivers before they can start taking trips."
        />
        <Button
          variant="outline"
          onClick={() => setRulesOpen(true)}
          className="h-8 rounded-lg text-[11px]"
        >
          <ListChecks className="size-3.5" />
          Verification rules
        </Button>
      </div>

      <div className="bg-card overflow-hidden rounded-2xl">
        <VerificationToolbar
          tab={tab}
          onTabChange={withReset(setTab)}
          counts={counts}
          query={query}
          onQueryChange={withReset(setQuery)}
          filters={[
            {
              label: "Status",
              options: statusOptions,
              value: status,
              onChange: withReset(setStatus),
            },
            {
              label: "Vehicle",
              options: vehicleOptions,
              value: vehicle,
              onChange: withReset(setVehicle),
            },
            {
              label: "Submitted",
              options: Object.keys(submittedWindows),
              value: submitted,
              onChange: withReset(setSubmitted),
            },
            { label: "City", options: cityOptions, value: city, onChange: withReset(setCity) },
          ]}
        />

        <VerificationTable
          rows={pageRows}
          empty={isEmpty}
          query={query.trim()}
          onClear={clearAll}
          onReview={(a) => {
            setSelectedId(a.id);
            setDrawerOpen(true);
          }}
        />

        {!isEmpty && (
          <PaginationBar
            total={filtered.length}
            page={safePage}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(s) => {
              setPageSize(s);
              setPage(1);
            }}
            pageSizeOptions={[10, 20, 50]}
            noun="applications"
          />
        )}
      </div>

      <ReviewDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        applicant={selected}
        onDecideDocument={decideDocument}
        onApprove={approve}
        onReject={reject}
        onRequestInfo={requestInfo}
      />

      <VerificationRulesSheet
        open={rulesOpen}
        onOpenChange={setRulesOpen}
        rules={rules}
        onSave={setRules}
      />
    </div>
  );
}
