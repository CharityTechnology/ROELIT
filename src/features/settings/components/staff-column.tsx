import type { Column } from "@/components/shared-components/data-table";
import { PersonCell } from "@/components/shared-components/person-cell";
import { StatusBadge } from "@/components/shared-components/status-badge";
import type { StaffMember } from "../types";
import { formatDay, formatRelative, toneFor } from "../utils";

export function staffColumns(onEdit?: (m: StaffMember) => void): Column<StaffMember>[] {
  return [
    {
      key: "member",
      header: "Staff member",
      cell: (m) => <PersonCell name={m.name} sub={m.email} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (m) => <StatusBadge tone={toneFor(m.status)}>{m.status}</StatusBadge>,
    },
    { key: "role", header: "Role", cell: (m) => m.role },
    { key: "lastActive", header: "Last active", cell: (m) => formatRelative(m.lastActiveAt) },
    { key: "added", header: "Added", cell: (m) => formatDay(m.addedAt) },
    {
      key: "actions",
      header: "Actions",
      cell: (m) => (
        <button type="button" onClick={() => onEdit?.(m)} className="font-semibold">
          Edit
        </button>
      ),
    },
  ];
}
