"use client";

import * as React from "react";
import type { Community, DeclineValues } from "../types";
import { nowIso } from "../utils";

export function useCommunities(initial: Community[]) {
  const [communities, setCommunities] = React.useState(initial);

  function update(id: string, fn: (c: Community) => Community) {
    setCommunities((list) => list.map((c) => (c.id === id ? fn(c) : c)));
  }

  return {
    communities,
    verify: (id: string) =>
      update(id, (c) => ({
        ...c,
        status: "Verified",
        verifiedAt: nowIso(),
        declineReason: undefined,
        declineFeedback: undefined,
      })),
    decline: (id: string, { reason, feedback }: DeclineValues) =>
      update(id, (c) => ({
        ...c,
        status: "Unsuccessful",
        declineReason: reason,
        declineFeedback: feedback || undefined,
      })),
  };
}
