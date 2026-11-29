"use client";

import * as React from "react";
import { DataTable } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { Transaction } from "../types";
import { uniq } from "../utils";
import { transactionColumns } from "./payments-columns";

export function TransactionsSection({
  rows,
  onView,
}: {
  rows: Transaction[];
  onView?: (t: Transaction) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [type, setType] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState<string[]>([]);
  const [method, setMethod] = React.useState<string[]>([]);

  const typeOptions = React.useMemo(() => uniq(rows.map((r) => r.type)), [rows]);
  const statusOptions = React.useMemo(() => uniq(rows.map((r) => r.status)), [rows]);
  const methodOptions = React.useMemo(() => uniq(rows.map((r) => r.method)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.name} ${r.id} ${r.reference ?? ""}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (type.length === 0 || type.includes(r.type)) &&
        (status.length === 0 || status.includes(r.status)) &&
        (method.length === 0 || method.includes(r.method))
      );
    });
  }, [rows, query, type, status, method]);

  const paged = usePagedList(filtered, 20);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      paged.reset();
    };
  }

  function clearAll() {
    setQuery("");
    setType([]);
    setStatus([]);
    setMethod([]);
    paged.reset();
  }

  return (
    <>
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search by name, transaction, trip or payment ID"
        filters={[
          { label: "Type", options: typeOptions, value: type, onChange: withReset(setType) },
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
        ]}
      />
      <DataTable
        columns={transactionColumns(onView)}
        rows={paged.pageRows}
        getRowKey={(r) => r.id}
        emptyTitle={
          query.trim() ? `No transactions match “${query.trim()}”` : "No transactions found"
        }
        emptyHint="Check the name or ID, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        noun="transactions today"
      />
    </>
  );
}
