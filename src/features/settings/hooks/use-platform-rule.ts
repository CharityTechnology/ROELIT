"use client";

import * as React from "react";
import type { PlatformRules, RuleValues } from "../types";
import { nowIso } from "../utils";

export function usePlatformRules(initial: PlatformRules, actor = "Biobele Owen") {
  const [rules, setRules] = React.useState(initial);

  function save(next: RuleValues) {
    setRules({ ...next, savedAt: nowIso(), savedBy: actor });
  }

  return { rules, save };
}
