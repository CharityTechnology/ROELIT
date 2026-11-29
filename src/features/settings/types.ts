export type RuleFieldKind = "text" | "percent" | "money" | "days";

export type RuleField = {
  id: string;
  label: string;
  kind: RuleFieldKind;
  hint?: string;
  wide?: boolean;
};

export type RuleSwitch = { id: string; label: string; description: string };

export type RuleSection = {
  id: string;
  title: string;
  description: string;
  fields: RuleField[];
  switches?: RuleSwitch[];
};

export type RuleValues = {
  values: Record<string, string>;
  switches: Record<string, boolean>;
};

export type PlatformRules = RuleValues & { savedAt: string; savedBy: string };

export type RoleDefinition = { name: string; description: string };

export type StaffMember = {
  id: string;
  name: string;
  email: string;
  status: string;
  role: string;
  lastActiveAt?: string;
  addedAt: string;
  addedBy: string;
  signedInOn?: string;
  newDeviceCheck?: string;
  supportChatsResolved?: number;
  safetyCasesHandled?: number;
  refundsIssued?: { count: number; amount: number };
};
