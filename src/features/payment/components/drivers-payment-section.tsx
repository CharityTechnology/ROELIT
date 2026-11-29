"use client";

import * as React from "react";
import { DataTable } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { DriverPayment } from "../types";
import { uniq } from "../utils";
import { payoutColumns } from "./payments-columns";

export function DriverPaymentsSection({
  rows,
  onView,
}: {
  rows: DriverPayment[];
  onView?: (p: DriverPayment) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [mode, setMode] = React.useState<string[]>([]);
  const [bank, setBank] = React.useState<string[]>([]);

  const statusOptions = React.useMemo(() => uniq(rows.map((r) => r.status)), [rows]);
  const modeOptions = React.useMemo(() => uniq(rows.map((r) => r.mode)), [rows]);
  const bankOptions = React.useMemo(() => uniq(rows.map((r) => r.bank)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.driverName} ${r.id} ${r.bank}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (status.length === 0 || status.includes(r.status)) &&
        (mode.length === 0 || mode.includes(r.mode)) &&
        (bank.length === 0 || bank.includes(r.bank))
      );
    });
  }, [rows, query, status, mode, bank]);

  const paged = usePagedList(filtered, 20);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      paged.reset();
    };
  }

  function clearAll() {
    setQuery("");
    setStatus([]);
    setMode([]);
    setBank([]);
    paged.reset();
  }

  return (
    <>
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search by driver, payout ID or bank"
        filters={[
          {
            label: "Status",
            options: statusOptions,
            value: status,
            onChange: withReset(setStatus),
          },
          {
            label: "Type",
            options: modeOptions,
            value: mode,
            onChange: withReset(setMode),
            emptyLabel: "All types",
          },
          { label: "Bank", options: bankOptions, value: bank, onChange: withReset(setBank) },
        ]}
      />
      <DataTable
        columns={payoutColumns(onView)}
        rows={paged.pageRows}
        getRowKey={(r) => r.id}
        emptyTitle={query.trim() ? `No payouts match “${query.trim()}”` : "No payouts found"}
        emptyHint="Check the driver, payout ID or bank, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        noun="payouts today"
      />
    </>
  );
}
