"use client";

import * as React from "react";
import { ConversationList, type SupportTab } from "@/features/support/components/conversation-list";
import { Thread } from "@/features/support/components/thread";
import { DetailsDrawer } from "@/features/support/components/details-drawer";
import { RefundDialog } from "@/features/support/components/refund-dialog";
import { ActionDialog } from "@/features/safety/components/action-dialog";
import type { Conversation } from "@/features/support/types";
import { cn } from "@/lib/utils";

const initial: Conversation[] = [
  {
    id: "c1",
    name: "Halima Sule",
    initials: "HS",
    role: "Rider",
    status: "In review",
    tone: "info",
    ref: "RL-1042",
    category: "Payment or fare",
    preview: "Okay, thank you. I'll wait.",
    time: "2m",
    unread: true,
    assigned: "Biobele Owen",
    action: "Issue refund",
    opened: "today, 9:39 AM",
    issue: "A charge or payment is wrong",
    phone: "+234 706 718 4432",
    email: "halima.sule@gmail.com",
    earlier: "2 · both resolved",
    ride: {
      id: "TR-98142",
      route: "23 Gimbiya Street → NHA, Garki",
      when: "25 Nov, 7:43 PM",
      driver: "Ibrahim Yusuf · ABJ 482 FK",
      quoted: "₦4,850",
      charged: "₦6,200 · Card •••• 4417",
    },
    messages: [
      {
        id: "m1",
        from: "customer",
        name: "Halima Sule",
        text: "I was charged ₦6,200 for this trip but the app showed ₦4,850 before I booked. Please refund the difference.",
        time: "9:39 AM",
      },
      {
        id: "m2",
        from: "agent",
        name: "Biobele Owen",
        text: "Hi Halima, thanks for flagging this. I can see the trip ended 2.5 km after your drop-off. I'm checking with the driver now.",
        time: "9:46 AM",
      },
      {
        id: "m3",
        from: "customer",
        name: "Halima Sule",
        text: "Okay, thank you. I'll wait.",
        time: "9:48 AM",
      },
      {
        id: "m4",
        from: "note",
        name: "Biobele Owen",
        text: "Driver confirmed he forgot to end the trip at NHA. Refund ₦1,350 to Halima's card and remind him to end trips on arrival.",
        time: "10:02 AM",
      },
    ],
  },
  {
    id: "c2",
    name: "Tunde Bakare",
    initials: "TB",
    role: "Rider",
    status: "In review",
    tone: "info",
    ref: "RL-1041",
    category: "Lost item",
    preview: "Thank you so much! I can pick it up anywhere in Jabi.",
    time: "8m",
    unread: true,
    assigned: "Biobele Owen",
    action: "Mark item returned",
    opened: "today, 7:12 AM",
    issue: "I left something in the car",
    phone: "+234 803 112 9087",
    email: "tunde.bakare@gmail.com",
    earlier: "1 · resolved",
    ride: {
      id: "TR-98466",
      route: "Wuse 2 → Jabi Lake Mall",
      when: "Today, 7:26 AM",
      driver: "Kia Picanto · GWA 86 LC",
      quoted: "₦2,300",
      charged: "₦2,300 · Cash",
    },
    messages: [
      {
        id: "m1",
        from: "customer",
        name: "Tunde Bakare",
        text: "I left my phone in the back seat. It's a black iPhone 15 in a green case.",
        time: "7:25 AM",
      },
      {
        id: "m2",
        from: "agent",
        name: "Biobele Owen",
        text: "Hi Tunde, sorry about that. I've messaged your driver, Emeka. He's checking the car now.",
        time: "7:30 AM",
      },
      {
        id: "m3",
        from: "customer",
        name: "Tunde Bakare",
        text: "Thank you so much! I can pick it up anywhere in Jabi.",
        time: "7:36 AM",
      },
      {
        id: "m4",
        from: "note",
        name: "Biobele Owen",
        text: "Emeka found the phone. Drop-off agreed at Jabi Lake Mall main gate, 6 PM today. Return fee ₦1,500 goes to Emeka.",
        time: "7:38 AM",
      },
    ],
  },
  {
    id: "c3",
    name: "Blessing Okoro",
    initials: "BO",
    role: "Driver",
    status: "Pending",
    tone: "warning",
    ref: "DL-0388",
    category: "Driver · Earnings",
    preview: "My payout for last week still hasn't come in.",
    time: "12m",
    unread: true,
    assigned: "Unassigned",
    action: "Issue refund",
    opened: "today, 8:05 AM",
    issue: "Weekly payout is missing",
    phone: "+234 809 220 1145",
    email: "blessing.okoro@gmail.com",
    earlier: "3 · all resolved",
    ride: {
      id: "TR-97011",
      route: "Garki → Airport Road",
      when: "21 Nov, 5:10 PM",
      driver: "Toyota Camry · ABJ 120 KD",
      quoted: "₦9,400",
      charged: "₦9,400 · Cash",
    },
    messages: [
      {
        id: "m1",
        from: "customer",
        name: "Blessing Okoro",
        text: "My payout for last week still hasn't come in.",
        time: "8:05 AM",
      },
    ],
  },
  {
    id: "c4",
    name: "Lami Garba",
    initials: "LG",
    role: "Driver",
    status: "Pending",
    tone: "warning",
    ref: "DL-0387",
    category: "Driver · Legal name change",
    preview: "I've uploaded my birth certificate and new...",
    time: "34m",
    assigned: "Unassigned",
    action: "Issue refund",
    opened: "today, 7:40 AM",
    issue: "Legal name change",
    phone: "+234 701 554 3321",
    email: "lami.garba@gmail.com",
    earlier: "None",
    ride: {
      id: "TR-96004",
      route: "Lugbe → Area 1",
      when: "20 Nov, 9:20 AM",
      driver: "Honda Accord · KJA 331 AB",
      quoted: "₦3,900",
      charged: "₦3,900 · Card",
    },
    messages: [
      {
        id: "m1",
        from: "customer",
        name: "Lami Garba",
        text: "I've uploaded my birth certificate and new documents for the name change.",
        time: "7:40 AM",
      },
    ],
  },
  {
    id: "c5",
    name: "Seun Adeyemi",
    initials: "SA",
    role: "Driver",
    status: "In review",
    tone: "info",
    ref: "DL-0329",
    category: "Driver · Route or fare dispute",
    preview: "You: Can you confirm the pickup point you...",
    time: "41m",
    assigned: "Biobele Owen",
    action: "Issue refund",
    opened: "today, 7:02 AM",
    issue: "Pickup point mismatch",
    phone: "+234 802 998 7710",
    email: "seun.adeyemi@gmail.com",
    earlier: "1 · resolved",
    ride: {
      id: "TR-95870",
      route: "Life Camp → Garki",
      when: "19 Nov, 8:55 AM",
      driver: "Toyota Corolla · LSD 504 KJ",
      quoted: "₦4,750",
      charged: "₦4,750 · Card",
    },
    messages: [
      {
        id: "m1",
        from: "agent",
        name: "Biobele Owen",
        text: "Can you confirm the pickup point you used?",
        time: "7:10 AM",
      },
    ],
  },
  {
    id: "c6",
    name: "Emeka Obi",
    initials: "EO",
    role: "Driver",
    status: "Resolved",
    tone: "success",
    ref: "DL-0286",
    category: "Driver · Documents",
    preview: "You: Your new licence is approved.",
    time: "1h",
    assigned: "Biobele Owen",
    resolved: true,
    action: "Issue refund",
    opened: "yesterday, 4:15 PM",
    issue: "Licence renewal",
    phone: "+234 805 441 6620",
    email: "emeka.obi@gmail.com",
    earlier: "2 · both resolved",
    ride: {
      id: "TR-95001",
      route: "Utako → Maitama",
      when: "18 Nov, 6:02 PM",
      driver: "Toyota Corolla · ABJ 777 AA",
      quoted: "₦2,450",
      charged: "₦2,450 · Cash",
    },
    messages: [
      {
        id: "m1",
        from: "agent",
        name: "Biobele Owen",
        text: "Your new licence is approved.",
        time: "Yesterday",
      },
    ],
  },
];

export default function Page() {
  const [items, setItems] = React.useState(initial);
  const [tab, setTab] = React.useState<SupportTab>("open");
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState<string | null>(initial[0].id);
  const [showThread, setShowThread] = React.useState(false);
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [refundOpen, setRefundOpen] = React.useState(false);
  const [resolveOpen, setResolveOpen] = React.useState(false);

  const me = "Biobele Owen";
  const open = items.filter((c) => !c.resolved);
  const counts: Record<SupportTab, number> = {
    mine: open.filter((c) => c.assigned === me).length,
    unassigned: open.filter((c) => c.assigned === "Unassigned").length,
    open: open.length,
    resolved: items.filter((c) => c.resolved).length,
  };

  const visible = items.filter((c) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || `${c.name} ${c.ref} ${c.ride.id}`.toLowerCase().includes(q);
    const matchesTab =
      tab === "resolved"
        ? c.resolved
        : !c.resolved &&
          (tab === "open" ||
            (tab === "mine" && c.assigned === me) ||
            (tab === "unassigned" && c.assigned === "Unassigned"));
    return matchesQuery && matchesTab;
  });

  const active = items.find((c) => c.id === activeId) ?? null;

  function select(id: string) {
    setActiveId(id);
    setShowThread(true);
    setItems((all) => all.map((c) => (c.id === id ? { ...c, unread: false } : c)));
  }

  function send(text: string, mode: "reply" | "note") {
    if (!active) return;
    const msg = {
      id: String(Date.now()),
      from: mode === "note" ? ("note" as const) : ("agent" as const),
      name: me,
      text,
      time: "Just now",
    };
    setItems((all) =>
      all.map((c) =>
        c.id === active.id
          ? {
              ...c,
              messages: [...c.messages, msg],
              preview: mode === "reply" ? `You: ${text}` : c.preview,
            }
          : c,
      ),
    );
  }

  function resolve() {
    if (!active) return;
    setItems((all) =>
      all.map((c) =>
        c.id === active.id
          ? { ...c, resolved: true, status: "Resolved", tone: "success" as const }
          : c,
      ),
    );
  }

  function reopen() {
    if (!active) return;
    setItems((all) =>
      all.map((c) =>
        c.id === active.id
          ? { ...c, resolved: false, status: "In review", tone: "info" as const }
          : c,
      ),
    );
  }

  function assign(name: string) {
    if (!active) return;
    setItems((all) => all.map((c) => (c.id === active.id ? { ...c, assigned: name } : c)));
  }

  const firstName = active ? active.name.split(" ")[0] : "";

  return (
    <div className="bg-card grid h-[calc(100vh-10rem)] min-h-[520px] overflow-hidden rounded-2xl lg:grid-cols-[320px_1fr]">
      <div
        className={cn(
          "border-border min-h-0 lg:border-r",
          showThread ? "hidden lg:block" : "block",
        )}
      >
        <ConversationList
          items={visible}
          activeId={activeId}
          tab={tab}
          onTab={setTab}
          counts={counts}
          query={query}
          onQuery={setQuery}
          onSelect={select}
        />
      </div>

      <div className={cn("min-h-0", showThread ? "block" : "hidden lg:block")}>
        {active ? (
          <Thread
            key={active.id}
            conversation={active}
            onBack={() => setShowThread(false)}
            onResolve={() => setResolveOpen(true)}
            onReopen={reopen}
            onAssign={assign}
            onDetails={() => setDetailsOpen(true)}
            onSend={send}
            onAction={() => setRefundOpen(true)}
          />
        ) : (
          <p className="text-muted-foreground flex h-full items-center justify-center text-xs">
            Select a conversation
          </p>
        )}
      </div>

      <DetailsDrawer item={active} open={detailsOpen} onOpenChange={setDetailsOpen} />

      <RefundDialog item={active} open={refundOpen} onOpenChange={setRefundOpen} />

      {active && (
        <ActionDialog
          open={resolveOpen}
          onOpenChange={setResolveOpen}
          title={`Resolve ${active.ref}?`}
          description={`${firstName} will get your closing message in the app. They can reopen the request within 7 days if something's still wrong.`}
          fields={[
            {
              name: "outcome",
              label: "Outcome",
              defaultValue: "Refunded ₦1,350 · driver ended the trip late",
            },
            {
              name: "message",
              label: `Closing message to ${firstName}`,
              defaultValue:
                "We've refunded ₦1,350 to your card. It should reach your bank in 3-5 working days. Thanks for your patience.",
            },
          ]}
          confirmLabel="Resolve request"
          tone="primary"
          onConfirm={resolve}
        />
      )}
    </div>
  );
}
