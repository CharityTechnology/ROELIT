import { format, subDays } from "date-fns";
import type { Community } from "./types";

function isoDaysAgo(days: number, time = "09:30:00") {
  return `${format(subDays(new Date(), days), "yyyy-MM-dd")}T${time}`;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const profiles: Record<
  string,
  { whoCanJoin: string; joiningMode: string; joining: string; payment: string }
> = {
  "School / University": {
    whoCanJoin: "Students only",
    joiningMode: "Approval required",
    joining: "Admin approval · student ID required",
    payment: "Members pay per ride",
  },
  "Estate / Residential": {
    whoCanJoin: "Residents only",
    joiningMode: "Approval required",
    joining: "Admin approval · proof of address required",
    payment: "Members pay per ride",
  },
  Church: {
    whoCanJoin: "Members of the church",
    joiningMode: "Open community",
    joining: "Open · no documents needed",
    payment: "Members pay per ride",
  },
  Company: {
    whoCanJoin: "Staff only",
    joiningMode: "Approval required",
    joining: "Admin approval · work email required",
    payment: "Company pays for rides",
  },
  Association: {
    whoCanJoin: "Members only",
    joiningMode: "Approval required",
    joining: "Admin approval · membership ID required",
    payment: "Members pay per ride",
  },
};

const documentTemplates = [
  { name: "Registration certificate", file: "registration.pdf", size: "1.4 MB" },
  { name: "Proof of operating address", file: "address-proof.pdf", size: "640 KB" },
  { name: "Representative ID", file: "representative-id.pdf", size: "940 KB" },
  { name: "Letter of authorisation", file: "authorisation.pdf", size: "420 KB" },
];

const representatives: [string, string][] = [
  ["Ada Okafor", "Registrar"],
  ["Tunde Bakare", "Chairperson"],
  ["Kemi Alabi", "Secretary"],
  ["Musa Abdullahi", "HR manager"],
  ["Fatima Usman", "Treasurer"],
];

type Base = {
  index: number;
  idNumber: number;
  name: string;
  type: string;
  location: string;
  adminName: string;
  organisationName?: string;
  status: string;
  submittedAt: string;
  members: number;
  verifiedAt?: string;
  declineReason?: string;
  declineFeedback?: string;
};

function build(b: Base): Community {
  const profile = profiles[b.type] ?? profiles.Association;
  const place = b.location.split(",")[0].trim();
  const [repName, repRole] = representatives[b.index % representatives.length];
  const drivers = Math.round(b.members * 0.165);

  return {
    id: `CM-${String(b.idNumber).padStart(4, "0")}`,
    name: b.name,
    status: b.status,
    type: b.type,
    location: b.location,
    city: b.location.split(",").pop()!.trim(),
    organisationName: b.organisationName ?? b.name,
    address: `${100 + b.index * 37} Main Road, ${b.location}`,
    officialEmail: `office@${slug(b.name)}.org`,
    officialPhone: `0903 555 ${String(100 + b.index).padStart(4, "0")}`,
    repName,
    repRole,
    adminName: b.adminName,
    adminRole: b.index % 2 === 0 ? "Rider" : "Driver",
    adminPhone: `+234 803 772 ${String(1000 + b.index * 37).padStart(4, "0")}`,
    adminEmail: `${b.adminName.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
    submittedAt: b.submittedAt,
    verifiedAt: b.verifiedAt,
    documents: documentTemplates.map((d, n) => ({
      id: `doc-${b.idNumber}-${n}`,
      name: d.name,
      fileName: `${slug(b.name)}-${d.file}`,
      size: d.size,
      checked: true,
    })),
    serviceArea:
      b.type === "School / University"
        ? `Campus and surrounding areas, ${place}`
        : `${place} and surrounding areas`,
    whoCanJoin: profile.whoCanJoin,
    joiningMode: profile.joiningMode,
    joining: profile.joining,
    payment: profile.payment,
    members: b.members,
    drivers,
    riders: b.members - drivers,
    ridesThisMonth: Math.round(b.members * 2.656),
    pendingRequests: b.status === "Verified" && b.index % 4 === 2 ? 4 : 0,
    declineReason: b.declineReason,
    declineFeedback: b.declineFeedback,
  };
}

// name, type, location, community admin, days since submitted, organisation name
const pendingRows: [string, string, string, string, number, string?][] = [
  [
    "UNIPORT Community",
    "School / University",
    "Choba, Port Harcourt",
    "Biobele Owen",
    2,
    "University of Port Harcourt",
  ],
  ["Northstar Estate", "Estate / Residential", "Lekki, Lagos", "Ada Okafor", 2],
  ["Covenant Chapel Riders", "Church", "Wuse 2, Abuja", "Tunde Bakare", 3],
  ["Interswitch Staff", "Company", "Victoria Island, Lagos", "Kemi Alabi", 3],
  ["NIJU Abuja Chapter", "Association", "Garki, Abuja", "Musa Abdullahi", 4],
  ["Gwarinpa Estate 2", "Estate / Residential", "Gwarinpa, Abuja", "Fatima Usman", 4],
  ["UniAbuja Students", "School / University", "Gwagwalada, Abuja", "Seun Adeyemi", 5],
  ["Mountain of Fire Jabi", "Church", "Jabi, Abuja", "Grace Udo", 5],
  ["Dangote Refinery Staff", "Company", "Lekki, Lagos", "Chinedu Eze", 6],
  ["Rivers Bar Association", "Association", "GRA, Port Harcourt", "Ngozi Nwosu", 6],
  ["Sunnyvale Estate", "Estate / Residential", "Lokogoma, Abuja", "Halima Sule", 7],
  ["Baze University", "School / University", "Jabi, Abuja", "Victor Eze", 8],
  ["St. Mulumba Parish", "Church", "Apo, Abuja", "Aisha Bello", 8],
  ["Andela Alumni", "Association", "Yaba, Lagos", "David Okon", 9],
];

// name, type, location, community admin, members, verified date, organisation name
const verifiedRows: [string, string, string, string, number, string, string?][] = [
  [
    "ROCO Community",
    "Church",
    "Jabi, Abuja",
    "Grace Udo",
    1284,
    "2026-09-12",
    "Redeemed Christian Church of God, Jabi",
  ],
  ["UNILAG Students", "School / University", "Akoka, Lagos", "Seun Adeyemi", 4932, "2026-08-30"],
  ["Lekki Gardens Estate", "Estate / Residential", "Lekki, Lagos", "Kemi Alabi", 412, "2026-08-18"],
  ["Flutterwave Staff", "Company", "Lekki, Lagos", "Tunde Bakare", 388, "2026-08-11"],
  ["Abuja Tech Community", "Association", "Wuse, Abuja", "Ada Okafor", 1046, "2026-08-04"],
  ["Living Faith Gwarinpa", "Church", "Gwarinpa, Abuja", "Fatima Usman", 2210, "2026-07-27"],
  [
    "University of Abuja",
    "School / University",
    "Gwagwalada, Abuja",
    "Musa Abdullahi",
    3876,
    "2026-07-20",
  ],
  ["Efab Estate", "Estate / Residential", "Lokogoma, Abuja", "Halima Sule", 540, "2026-07-13"],
  [
    "NNPC Towers Staff",
    "Company",
    "Central Business District, Abuja",
    "Chinedu Eze",
    1230,
    "2026-07-06",
  ],
  ["ICAN Abuja", "Association", "Garki, Abuja", "Ngozi Nwosu", 702, "2026-06-29"],
  ["Daystar Christian Centre", "Church", "Oregun, Lagos", "Victor Eze", 1910, "2026-06-22"],
  ["Covenant University", "School / University", "Ota, Lagos", "Aisha Bello", 5410, "2026-06-15"],
  ["Banana Island Estate", "Estate / Residential", "Ikoyi, Lagos", "David Okon", 296, "2026-06-09"],
  ["MTN Staff Abuja", "Company", "Maitama, Abuja", "Grace Udo", 860, "2026-06-01"],
];

// name, type, location, community admin, days since submitted, reason
const unsuccessfulRows: [string, string, string, string, number, string][] = [
  [
    "Eastgate Residents",
    "Estate / Residential",
    "Wuse, Abuja",
    "Aisha Bello",
    6,
    "Proof of operating address is missing",
  ],
  [
    "Lagos Lawyers Forum",
    "Association",
    "Ikeja, Lagos",
    "Seun Adeyemi",
    9,
    "Registration certificate is unreadable",
  ],
  [
    "Zenith Staff Club",
    "Company",
    "Victoria Island, Lagos",
    "Ngozi Nwosu",
    12,
    "Representative ID doesn’t match the authorised representative",
  ],
];

const pending = pendingRows.map(([name, type, location, adminName, days, org], i) =>
  build({
    index: i,
    idNumber: 431 - i,
    name,
    type,
    location,
    adminName,
    organisationName: org,
    status: "Pending",
    submittedAt: isoDaysAgo(days),
    members: 0,
  }),
);

const verified = verifiedRows.map(([name, type, location, adminName, members, date, org], i) =>
  build({
    index: i + 20,
    idNumber: 298 - i * 3,
    name,
    type,
    location,
    adminName,
    organisationName: org,
    status: "Verified",
    submittedAt: `${date}T09:30:00`,
    verifiedAt: `${date}T14:00:00`,
    members,
  }),
);

const unsuccessful = unsuccessfulRows.map(([name, type, location, adminName, days, reason], i) =>
  build({
    index: i + 40,
    idNumber: 392 - i * 5,
    name,
    type,
    location,
    adminName,
    status: "Unsuccessful",
    submittedAt: isoDaysAgo(days),
    members: 0,
    declineReason: reason,
    declineFeedback: "Please upload a clearer copy and submit again.",
  }),
);

export const communities: Community[] = [...pending, ...verified, ...unsuccessful];
