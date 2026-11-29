"use client";

import * as React from "react";
import { DataTable } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { Refund } from "../types";
import { uniq } from "../utils";
import { refundColumns } from "./payments-columns";

export function RefundsSection({ rows, onView }: { rows: Refund[]; onView?: (r: Refund) => void }) {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string[]>([]);
  const [method, setMethod] = React.useState<string[]>([]);
  const [issuedBy, setIssuedBy] = React.useState<string[]>([]);

  const statusOptions = React.useMemo(() => uniq(rows.map((r) => r.status)), [rows]);
  const methodOptions = React.useMemo(() => uniq(rows.map((r) => r.method)), [rows]);
  const issuerOptions = React.useMemo(() => uniq(rows.map((r) => r.issuedBy)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.riderName} ${r.id} ${r.requestId}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (status.length === 0 || status.includes(r.status)) &&
        (method.length === 0 || method.includes(r.method)) &&
        (issuedBy.length === 0 || issuedBy.includes(r.issuedBy))
      );
    });
  }, [rows, query, status, method, issuedBy]);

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
    setMethod([]);
    setIssuedBy([]);
    paged.reset();
  }

  return (
    <>
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search by rider, refund or request ID"
        filters={[
          {
            label: "Status",
            options: statusOptions,
            value: status,
            onChange: withReset(setStatus),
          },
          {
            label: "Method",
            options: methodOptions,
            value: method,
            onChange: withReset(setMethod),
          },
          {
            label: "Issued by",
            options: issuerOptions,
            value: issuedBy,
            onChange: withReset(setIssuedBy),
            emptyLabel: "Anyone",
          },
        ]}
      />
      <DataTable
        columns={refundColumns(onView)}
        rows={paged.pageRows}
        getRowKey={(r) => r.id}
        emptyTitle={query.trim() ? `No refunds match “${query.trim()}”` : "No refunds found"}
        emptyHint="Check the rider, refund or request ID, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        noun="refunds"
      />
    </>
  );
}
