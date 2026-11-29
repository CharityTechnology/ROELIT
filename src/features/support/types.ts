import type { StatusTone } from "@/components/shared-components/status-badge";

export type Message = {
  id: string;
  from: "customer" | "agent" | "note";
  name: string;
  text: string;
  time: string;
};

export type Conversation = {
  id: string;
  name: string;
  initials: string;
  role: "Rider" | "Driver";
  status: string;
  tone: StatusTone;
  ref: string;
  category: string;
  preview: string;
  time: string;
  unread?: boolean;
  assigned: string;
  resolved?: boolean;
  action: string;
  opened: string;
  issue: string;
  phone: string;
  email: string;
  earlier: string;
  ride: {
    id: string;
    route: string;
    when: string;
    driver: string;
    quoted: string;
    charged: string;
  };
  messages: Message[];
};
