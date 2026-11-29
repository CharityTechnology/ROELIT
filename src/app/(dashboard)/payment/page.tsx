"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared-components/page-header";
import { TabBar, type TabItem } from "@/components/shared-components/list-toolbar";
import { usePayments } from "@/features/payment/hooks/use-payment";
import {
  driverBalances,
  driverPayments,
  paymentsSummary,
  refunds,
  transactions,
} from "@/features/payment/mock-data";
import { BalanceDrawer } from "@/features/payment/components/balance-drawer";
import { CommissionSection } from "@/features/payment/components/commission-section";
import { DriverPaymentsSection } from "@/features/payment/components/drivers-payment-section";
import { PaymentDetailDrawer } from "@/features/payment/components/payment-detail-drawer";
import { PaymentsSummary } from "@/features/payment/components/payment-summary";
import { RefundDrawer } from "@/features/payment/components/refund-drawer";
import { RefundsSection } from "@/features/payment/components/refund-section";
import { TransactionsSection } from "@/features/payment/components/transactions-section";

type Tab = "transactions" | "payouts" | "commission" | "refunds";

export default function Page() {
  const { payments, balances, retry, remind, sendReminder } = usePayments({
    payments: driverPayments,
    balances: driverBalances,
  });

  const [tab, setTab] = React.useState<Tab>("transactions");

  const [paymentId, setPaymentId] = React.useState<string | null>(null);
  const [paymentOpen, setPaymentOpen] = React.useState(false);
  const selectedPayment = payments.find((p) => p.id === paymentId) ?? null;

  const [balanceId, setBalanceId] = React.useState<string | null>(null);
  const [balanceOpen, setBalanceOpen] = React.useState(false);
  const selectedBalance = balances.find((b) => b.driverId === balanceId) ?? null;

  const [refundId, setRefundId] = React.useState<string | null>(null);
  const [refundOpen, setRefundOpen] = React.useState(false);
  const selectedRefund = refunds.find((r) => r.id === refundId) ?? null;

  const tabs: TabItem<Tab>[] = [
    { key: "transactions", label: "All transactions" },
    { key: "payouts", label: "Driver payments" },
    { key: "commission", label: "Commission owed", count: balances.length },
    { key: "refunds", label: "Refunds" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Payments"
          subtitle="Driver payouts, commission owed on cash trips and refunds, all in one place."
        />
        <Button variant="outline" className="h-8 rounded-lg text-[11px]">
          <Download className="size-3.5" />
          Export
        </Button>
      </div>

      <PaymentsSummary stats={paymentsSummary} />

      <div className="bg-card overflow-hidden rounded-2xl">
        <TabBar tabs={tabs} value={tab} onChange={setTab} />

        {tab === "transactions" && <TransactionsSection rows={transactions} />}

        {tab === "payouts" && (
          <DriverPaymentsSection
            rows={payments}
            onView={(p) => {
              setPaymentId(p.id);
              setPaymentOpen(true);
            }}
          />
        )}

        {tab === "commission" && (
          <CommissionSection
            rows={balances}
            onView={(b) => {
              setBalanceId(b.driverId);
              setBalanceOpen(true);
            }}
          />
        )}

        {tab === "refunds" && (
          <RefundsSection
            rows={refunds}
            onView={(r) => {
              setRefundId(r.id);
              setRefundOpen(true);
            }}
          />
        )}
      </div>

      <PaymentDetailDrawer
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        payment={selectedPayment}
        onRetry={retry}
        onRemind={remind}
      />

      <BalanceDrawer
        open={balanceOpen}
        onOpenChange={setBalanceOpen}
        balance={selectedBalance}
        onSendReminder={sendReminder}
      />

      <RefundDrawer open={refundOpen} onOpenChange={setRefundOpen} refund={selectedRefund} />
    </div>
  );
}
