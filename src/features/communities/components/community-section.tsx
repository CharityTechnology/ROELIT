"use client";

import * as React from "react";
import { DataTable, type Column } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { Community } from "../types";
import { uniq } from "../utils";

export function CommunitiesSection({
  rows,
  columns,
  noun,
  emptyTitle,
}: {
  rows: Community[];
  columns: Column<Community>[];
  noun: string;
  emptyTitle: string;
}) {
  const [query, setQuery] = React.useState("");
  const [type, setType] = React.useState<string[]>([]);
  const [joining, setJoining] = React.useState<string[]>([]);
  const [city, setCity] = React.useState<string[]>([]);

  const typeOptions = React.useMemo(() => uniq(rows.map((r) => r.type)), [rows]);
  const joiningOptions = React.useMemo(() => uniq(rows.map((r) => r.joiningMode)), [rows]);
  const cityOptions = React.useMemo(() => uniq(rows.map((r) => r.city)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.name} ${r.adminName} ${r.id}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (type.length === 0 || type.includes(r.type)) &&
        (joining.length === 0 || joining.includes(r.joiningMode)) &&
        (city.length === 0 || city.includes(r.city))
      );
    });
  }, [rows, query, type, joining, city]);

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
    setJoining([]);
    setCity([]);
    paged.reset();
  }

  return (
    <>
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search by community, admin or ID"
        filters={[
          { label: "Type", options: typeOptions, value: type, onChange: withReset(setType) },
          {
            label: "Joining",
            options: joiningOptions,
            value: joining,
            onChange: withReset(setJoining),
            emptyLabel: "Any",
          },
          { label: "City", options: cityOptions, value: city, onChange: withReset(setCity) },
        ]}
      />
      <DataTable
        columns={columns}
        rows={paged.pageRows}
        getRowKey={(r) => r.id}
        emptyTitle={query.trim() ? `No communities match “${query.trim()}”` : emptyTitle}
        emptyHint="Check the community name, admin or ID, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        noun={noun}
      />
    </>
  );
}
