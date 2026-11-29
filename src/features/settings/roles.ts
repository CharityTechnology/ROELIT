import type { RoleDefinition } from "./types";

export const roleDefinitions: RoleDefinition[] = [
  {
    name: "Super Admin",
    description: "Full access, including Payments, Communities, Settings and every support chat.",
  },
  {
    name: "Ops",
    description:
      "Trips, Verification, Users, Safety and their own support chats, including refunds.",
  },
  {
    name: "Finance",
    description: "Payments only. Can see a support chat when it’s linked to a refund.",
  },
];
