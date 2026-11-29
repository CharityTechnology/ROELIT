"use client";

import * as React from "react";
import { DataTable } from "@/components/shared-components/data-table";
import { FilterBar } from "@/components/shared-components/list-toolbar";
import { PaginationBar } from "@/components/shared-components/pagination-bar";
import { usePagedList } from "@/hooks/use-paged-list";
import type { DriverBalance } from "../types";
import { uniq } from "../utils";
import { balanceColumns } from "./payments-columns";

const amountRanges: Record<string, (n: number) => boolean> = {
  "Under ₦5,000": (n) => n < 5000,
  "₦5,000 to ₦10,000": (n) => n >= 5000 && n <= 10000,
  "Over ₦10,000": (n) => n > 10000,
};

const owingRanges: Record<string, (d: number) => boolean> = {
  "1 to 3 days": (d) => d >= 1 && d <= 3,
  "4 to 7 days": (d) => d >= 4 && d <= 7,
  "Over 7 days": (d) => d > 7,
};

export function CommissionSection({
  rows,
  onView,
}: {
  rows: DriverBalance[];
  onView?: (b: DriverBalance) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [amount, setAmount] = React.useState<string[]>([]);
  const [owing, setOwing] = React.useState<string[]>([]);
  const [city, setCity] = React.useState<string[]>([]);

  const cityOptions = React.useMemo(() => uniq(rows.map((r) => r.city)), [rows]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesQuery = !q || `${r.name} ${r.driverId}`.toLowerCase().includes(q);
      const matchesAmount =
        amount.length === 0 || amount.some((a) => amountRanges[a]?.(r.amountOwed));
      const matchesOwing = owing.length === 0 || owing.some((o) => owingRanges[o]?.(r.owingDays));
      const matchesCity = city.length === 0 || city.includes(r.city);
      return matchesQuery && matchesAmount && matchesOwing && matchesCity;
    });
  }, [rows, query, amount, owing, city]);

  const paged = usePagedList(filtered, 20);

  function withReset<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      paged.reset();
    };
  }

  function clearAll() {
    setQuery("");
    setAmount([]);
    setOwing([]);
    setCity([]);
    paged.reset();
  }

  return (
    <>
      <FilterBar
        query={query}
        onQueryChange={withReset(setQuery)}
        placeholder="Search by driver or driver ID"
        filters={[
          {
            label: "Amount",
            options: Object.keys(amountRanges),
            value: amount,
            onChange: withReset(setAmount),
            emptyLabel: "Any",
          },
          {
            label: "Owing for",
            options: Object.keys(owingRanges),
            value: owing,
            onChange: withReset(setOwing),
            emptyLabel: "Any time",
          },
          { label: "City", options: cityOptions, value: city, onChange: withReset(setCity) },
        ]}
      />
      <DataTable
        columns={balanceColumns(onView)}
        rows={paged.pageRows}
        getRowKey={(r) => r.driverId}
        emptyTitle={
          query.trim() ? `No drivers match “${query.trim()}”` : "No drivers owe commission"
        }
        emptyHint="Check the driver name or ID, or clear your search and filters."
        onClear={clearAll}
      />
      <PaginationBar
        total={filtered.length}
        page={paged.page}
        pageSize={paged.pageSize}
        onPageChange={paged.setPage}
        onPageSizeChange={paged.setPageSize}
        pageSizeOptions={[10, 20, 50]}
        noun="drivers"
      />
    </>
  );
}
