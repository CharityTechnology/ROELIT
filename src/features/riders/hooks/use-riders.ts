"use client";

import * as React from "react";
import type { Rider, RiderStatus } from "../types";

export function useRiders(initial: Rider[]) {
  const [riders, setRiders] = React.useState(initial);

  function setStatus(id: string, status: RiderStatus) {
    setRiders((list) => list.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return {
    riders,
    suspend: (id: string) => setStatus(id, "Suspended"),
    reinstate: (id: string) => setStatus(id, "Active"),
  };
}
