"use client";

import * as React from "react";
import type { StaffMember } from "../types";

export function useStaff(initial: StaffMember[]) {
  const [staff, setStaff] = React.useState(initial);

  function update(id: string, fn: (m: StaffMember) => StaffMember) {
    setStaff((list) => list.map((m) => (m.id === id ? fn(m) : m)));
  }

  return {
    staff,
    changeRole: (id: string, role: string) => update(id, (m) => ({ ...m, role })),
    deactivate: (id: string) => update(id, (m) => ({ ...m, status: "Deactivated" })),
    reactivate: (id: string) => update(id, (m) => ({ ...m, status: "Active" })),
  };
}
