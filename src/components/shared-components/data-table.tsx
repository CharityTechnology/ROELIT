import { Button } from "@/components/ui/button";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
};

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyTitle = "Nothing found",
  emptyHint = "Clear your search and filters to see everything.",
  onClear,
}: {
  columns: Column<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyTitle?: string;
  emptyHint?: string;
  onClear?: () => void;
}) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-5 py-20 text-center">
        <p className="text-xs font-semibold">{emptyTitle}</p>
        <p className="text-muted-foreground max-w-xs text-[11px]">{emptyHint}</p>
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
          className="mt-1 h-7 rounded-full text-[11px]"
        >
          Clear search and filters
        </Button>
      </div>
    );
  }

  return (
    <div className="max-h-[560px] overflow-auto">
      <table className="w-full min-w-[720px] text-[11px]">
        <thead>
          <tr className="text-muted-foreground text-left">
            {columns.map((c) => (
              <th key={c.key} className="bg-muted sticky top-0 z-10 px-5 py-2.5 font-semibold">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)} className="border-border border-b last:border-0">
              {columns.map((c) => (
                <td key={c.key} className={c.className ?? "px-5 py-2.5"}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
