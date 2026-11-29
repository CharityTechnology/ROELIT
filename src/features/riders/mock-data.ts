import type { Rider, RiderStatus, RiderTrip } from "./types";

const communitiesByCity: Record<string, string[]> = {
  Lagos: ["UNILAG Students", "Lekki Gardens", "Yaba Tech Hub"],
  Abuja: ["Wuse Estate Residents", "Maitama Residents"],
};

export const communityOptions = Object.values(communitiesByCity).flat();
export const cityOptions = Object.keys(communitiesByCity);

type Row = [string, RiderStatus, number, string, string];

const rows: Row[] = [
  ["Chiamaka Obi", "Active", 128, "2025-02-14", "Lekki, Lagos"],
  ["Tunde Bakare", "Active", 64, "2026-03-02", "Garki, Abuja"],
  ["Halima Sule", "Active", 22, "2025-01-09", "Wuse, Abuja"],
  ["Ifeanyi Okafor", "Active", 97, "2024-10-21", "Yaba, Lagos"],
  ["Zainab Lawal", "Suspended", 93, "2025-06-05", "Maitama, Abuja"],
  ["Seun Adeyemi", "Active", 341, "2024-11-18", "Ikeja, Lagos"],
  ["Grace Udo", "Active", 8, "2026-11-12", "Lekki, Lagos"],
  ["Musa Abdullahi", "Active", 156, "2025-04-30", "Garki, Abuja"],
  ["Kemi Alabi", "Active", 72, "2025-08-07", "Surulere, Lagos"],
  ["Chinedu Eze", "Active", 45, "2025-09-19", "Wuse, Abuja"],
  ["Aisha Bello", "Active", 267, "2024-12-03", "Maitama, Abuja"],
  ["David Okon", "Active", 3, "2026-11-24", "Yaba, Lagos"],
  ["Folake Ojo", "Suspended", 58, "2026-03-11", "Lekki, Lagos"],
  ["Yusuf Garba", "Active", 89, "2024-11-27", "Garki, Abuja"],
  ["Ngozi Nwosu", "Active", 204, "2025-01-15", "Ikeja, Lagos"],
  ["Emeka Uche", "Active", 31, "2025-10-02", "Wuse, Abuja"],
  ["Blessing Akpan", "Active", 150, "2025-04-08", "Surulere, Lagos"],
  ["Samuel Ade", "Active", 62, "2025-07-22", "Yaba, Lagos"],
  ["Fatima Usman", "Active", 97, "2025-06-16", "Maitama, Abuja"],
  ["Victor Nnaji", "Active", 12, "2026-11-01", "Lekki, Lagos"],
];

const tripTemplates: Omit<RiderTrip, "id">[] = [
  {
    route: "Lekki Phase 1 → Ikeja GRA",
    meta: "Today, 9:42 AM · ₦4,200 · Economy",
    status: "Completed",
  },
  {
    route: "Ikeja GRA → Yaba",
    meta: "Yesterday, 6:35 PM · ₦6,200 · Economy",
    status: "Completed",
  },
  {
    route: "Yaba → Lekki Phase 1",
    meta: "22 Nov, 9:12 PM · Ride cancelled",
    status: "Cancelled",
  },
];

function build([name, status, trips, joinedAt, location]: Row, i: number): Rider {
  const city = location.split(",").pop()!.trim();
  const suspended = status === "Suspended";

  return {
    id: `rider-${i + 1}`,
    riderId: `RDR-${25947 - i * 211}`,
    name,
    status,
    phone:
      i === 0
        ? "+234 812 554 2093"
        : `+234 8${10 + (i % 9)} ${100 + ((i * 53) % 900)} ${1000 + ((i * 2711) % 9000)}`,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
    location,
    joinedAt,
    trips,
    rating: (4.8 - (i % 4) * 0.1).toFixed(1),
    totalSpent: Math.round((trips * 3223) / 100) * 100,
    cancellationRate: `${3 + (i % 4)}%`,
    paymentMethod: i % 3 === 2 ? "Cash" : `Card •••• ${4417 - i * 37}`,
    communities: communitiesByCity[city].slice(0, 2 - (i % 2)),
    recentTrips: tripTemplates.map((t, n) => ({ id: `TR-${98400 + i * 3 + n}`, ...t })),
    openTickets: suspended ? 1 : 0,
    safetyReports: suspended ? 2 : 0,
    lastActive: "Today, 9:12 AM",
  };
}

export const riders: Rider[] = rows.map(build);
