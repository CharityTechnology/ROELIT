"use client";

import * as React from "react";
import { DataTable } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { StaffMember } from "../types";
import { plural, uniq } from "../utils";
import { staffColumns } from "./staff-column";

export function StaffSection({
  rows,
  onEdit,
}: {
  rows: StaffMember[];
  onEdit?: (m: StaffMember) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [role, setRole] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState<string[]>([]);

  const roleOptions = React.useMemo(() => uniq(rows.map((r) => r.role)), [rows]);
  const statusOptions = React.useMemo(() => uniq(rows.map((r) => r.status)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.name} ${r.email}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (role.length === 0 || role.includes(r.role)) &&
        (status.length === 0 || status.includes(r.status))
      );
    });
  }, [rows, query, role, status]);

  const paged = usePagedList(filtered, 20);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      paged.reset();
    };
  }

  function clearAll() {
    setQuery("");
    setRole([]);
    setStatus([]);
    paged.reset();
  }

  const invites = rows.filter((r) => r.status.toLowerCase() === "invited").length;
  const summary = `${rows.length} staff${invites > 0 ? ` · ${plural(invites, "invite")} waiting` : ""}`;

  return (
    <div className="bg-card overflow-hidden rounded-2xl">
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search staff by name or email"
        filters={[
          { label: "Role", options: roleOptions, value: role, onChange: withReset(setRole) },
          {
            label: "Status",
            options: statusOptions,
            value: status,
            onChange: withReset(setStatus),
          },
        ]}
      />
      <DataTable
        columns={staffColumns(onEdit)}
        rows={paged.pageRows}
        getRowKey={(r) => r.id}
        emptyTitle={query.trim() ? `No staff match “${query.trim()}”` : "No staff found"}
        emptyHint="Check the name or email, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        summary={summary}
      />
    </div>
  );
}
