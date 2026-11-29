"use client";

import * as React from "react";
import type { DriverBalance, DriverPayment } from "../types";
import { firstName, formatMoney, isFailed, nowIso } from "../utils";

export function usePayments(initial: { payments: DriverPayment[]; balances: DriverBalance[] }) {
  const [payments, setPayments] = React.useState(initial.payments);
  const [balances, setBalances] = React.useState(initial.balances);

  function updatePayment(id: string, fn: (p: DriverPayment) => DriverPayment) {
    setPayments((list) => list.map((p) => (p.id === id ? fn(p) : p)));
  }

  function retry(id: string) {
    updatePayment(id, (p) => {
      if (!isFailed(p.status)) return p;
      return {
        ...p,
        status: "Processing",
        failureReason: undefined,
        history: [
          ...p.history,
          { id: `ph-${Date.now()}`, text: `Retry sent to ${p.bank}`, time: nowIso() },
        ],
      };
    });
  }

  function remind(id: string) {
    updatePayment(id, (p) => ({
      ...p,
      reminded: true,
      history: [
        ...p.history,
        {
          id: `ph-${Date.now()}`,
          text: `${firstName(p.driverName)} reminded to update their bank details`,
          time: nowIso(),
        },
      ],
    }));
  }

  function sendReminder(driverId: string) {
    setBalances((list) =>
      list.map((b) =>
        b.driverId === driverId
          ? {
              ...b,
              lastReminder: { time: nowIso(), channel: "in app" },
              activity: [
                {
                  id: `ba-${Date.now()}`,
                  text: `Reminder sent in app for ${formatMoney(b.amountOwed)}`,
                  time: nowIso(),
                },
                ...b.activity,
              ],
            }
          : b,
      ),
    );
  }

  return { payments, balances, retry, remind, sendReminder };
}
