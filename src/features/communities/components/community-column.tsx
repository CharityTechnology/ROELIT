import type { Column } from "@/components/shared-components/data-table";
import { PersonCell } from "@/components/shared-components/person-cell";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { Community } from "../types";
import { formatDay, isPending, timeAgo, toneFor } from "../utils";

function ActionButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="font-semibold">
      {label}
    </button>
  );
}

const communityColumn: Column<Community> = {
  key: "community",
  header: "Community",
  cell: (c) => <PersonCell name={c.name} sub={`${c.id} · ${c.location}`} />,
};

const statusColumn: Column<Community> = {
  key: "status",
  header: "Status",
  cell: (c) => <StatusBadge tone={toneFor(c.status)}>{c.status}</StatusBadge>,
};

const typeColumn: Column<Community> = { key: "type", header: "Type", cell: (c) => c.type };

export function reviewColumns(onOpen?: (c: Community) => void): Column<Community>[] {
  return [
    communityColumn,
    statusColumn,
    typeColumn,
    { key: "admin", header: "Community admin", cell: (c) => c.adminName },
    { key: "submitted", header: "Submitted", cell: (c) => timeAgo(c.submittedAt) },
    {
      key: "actions",
      header: "Actions",
      cell: (c) => (
        <ActionButton label={isPending(c.status) ? "Review" : "View"} onClick={() => onOpen?.(c)} />
      ),
    },
  ];
}

export function verifiedColumns(onOpen?: (c: Community) => void): Column<Community>[] {
  return [
    communityColumn,
    statusColumn,
    typeColumn,
    { key: "members", header: "Members", cell: (c) => c.members.toLocaleString("en-US") },
    {
      key: "verified",
      header: "Verified",
      cell: (c) => (c.verifiedAt ? formatDay(c.verifiedAt) : "—"),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (c) => <ActionButton label="View" onClick={() => onOpen?.(c)} />,
    },
  ];
}
