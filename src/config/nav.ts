import {
  Banknote,
  FileText,
  Headphones,
  House,
  Route,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  children?: { label: string; href: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Overview", href: "/overview", icon: House },
  {
    label: "Trips",
    href: "/trips",
    icon: Route,
    children: [
      { label: "Live trips", href: "/trips/live" },
      { label: "All trips", href: "/trips/all" },
    ],
  },
  { label: "Verification", href: "/verification", icon: FileText },
  {
    label: "Users",
    href: "/users",
    icon: Users,
  
    children: [
      { label: "Riders", href: "/users/riders" },
      { label: "Drivers", href: "/users/drivers" },
    ],
  },
  { label: "Safety", href: "/safety", icon: ShieldCheck },
  { label: "Support", href: "/support", icon: Headphones },
  { label: "Payments", href: "/payments", icon: Banknote },
  { label: "Communities", href: "/communities", icon: UserRound },
];

export const settingsHref = "/settings";