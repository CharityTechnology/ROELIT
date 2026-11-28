"use client";

import * as React from "react";

export function useCountdown(seconds: number, { startActive = false } = {}) {
  const [remaining, setRemaining] = React.useState(startActive ? seconds : 0);

  React.useEffect(() => {
    if (remaining <= 0) return;
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining]);

  const start = React.useCallback(() => setRemaining(seconds), [seconds]);

  return { remaining, active: remaining > 0, start };
}