import type { Applicant, ApplicantStatus, DocumentStatus, VerificationDocument } from "./types";

const templates: Pick<VerificationDocument, "kind" | "name" | "meta">[] = [
  { kind: "photo", name: "Driver photo", meta: "Live capture · Face match 92%" },
  { kind: "id", name: "Government-issued ID", meta: "NIN · Front & back" },
  { kind: "licence", name: "Driver’s licence", meta: "Front & back · Expires Mar 2029" },
  { kind: "registration", name: "Vehicle registration document", meta: "1 file · Uploaded" },
  { kind: "vehicle-photos", name: "Vehicle photos", meta: "Front, back & interior · 3 photos" },
];

const letter: Record<string, DocumentStatus> = {
  V: "Verified",
  P: "Pending",
  I: "In review",
  R: "Rejected",
};

type Row = [string, ApplicantStatus, string, string, string, number, string];

const rows: Row[] = [
  ["Adekunle Musa", "Pending", "Toyota Corolla", "LSD 921 KR", "2 days ago", 2, "IVVPP"],
  ["Blessing Okoro", "In review", "Honda Civic", "ABJ 214 KT", "1 day ago", 1, "VVIPP"],
  ["Chidinma Eze", "Pending", "Kia Rio", "KTU 558 FL", "3 hours ago", 0, "PPPPP"],
  ["Aminu Bala", "Rejected", "Toyota Camry", "ABJ 703 ML", "5 days ago", 5, "VRVVV"],
  ["Emeka Obi", "In review", "Kia Picanto", "GWA 116 LC", "18 hours ago", 0, "VVVVI"],
  ["Fatima Bello", "Pending", "Hyundai Elantra", "KUJ 441 MN", "6 hours ago", 0, "VPPPP"],
  ["Ibrahim Yusuf", "Verified", "Toyota Corolla", "ABJ 482 FK", "4 days ago", 4, "VVVVV"],
  ["Joy Adamu", "Pending", "Toyota Corolla", "LSD 921 KR", "40 min ago", 0, "PPPPP"],
  ["Kunle Ade", "In review", "Honda Civic", "ABJ 214 KT", "1 day ago", 1, "VVIPP"],
  ["Lami Garba", "Pending", "Kia Rio", "KTU 558 FL", "2 days ago", 2, "PPPPP"],
  ["Musa Sani", "Rejected", "Toyota Camry", "ABJ 703 ML", "6 days ago", 6, "VVRVV"],
  ["Ngozi Udo", "In review", "Kia Picanto", "GWA 116 LC", "20 hours ago", 0, "VVVIP"],
  ["Obinna Nwafor", "Pending", "Hyundai Elantra", "KUJ 441 MN", "3 days ago", 3, "PPPPP"],
  ["Patience Ola", "Verified", "Toyota Corolla", "ABJ 482 FK", "5 days ago", 5, "VVVVV"],
  ["Rabiu Hassan", "Pending", "Toyota Corolla", "LSD 921 KR", "8 hours ago", 0, "VPPPP"],
  ["Sade Martins", "In review", "Honda Civic", "ABJ 214 KT", "1 day ago", 1, "VVVPI"],
  ["Tobi Ige", "Pending", "Kia Rio", "KTU 558 FL", "2 days ago", 2, "PPPPP"],
  ["Uche Kalu", "Rejected", "Toyota Camry", "ABJ 703 ML", "6 days ago", 6, "VVVRV"],
  ["Victor Eze", "In review", "Kia Picanto", "GWA 116 LC", "12 hours ago", 0, "VIPPP"],
  ["Yemi Bakare", "Pending", "Hyundai Elantra", "KUJ 441 MN", "4 hours ago", 0, "PPPPP"],
];

function build(
  [name, status, makeModel, plate, appliedAgo, appliedDaysAgo, pattern]: Row,
  i: number,
): Applicant {
  const documents: VerificationDocument[] = templates.map((t, d) => ({
    id: `doc-${i}-${d}`,
    ...t,
    meta: t.kind === "registration" ? `${t.meta} ${appliedAgo}` : t.meta,
    status: letter[pattern[d]],
  }));

  const verifiedEntries = documents
    .map((doc, d) => ({ doc, d }))
    .filter(({ doc }) => doc.status === "Verified")
    .reverse()
    .map(({ doc, d }) => ({
      id: `act-${i}-v${d}`,
      actor: "Biobele Owen",
      text: `verified ${doc.name}`,
      time: `Today, 9:${12 + d * 3} AM`,
    }));

  return {
    id: `app-${i + 1}`,
    driverId: `DRV-${88421 + i * 7}`,
    name,
    status,
    appliedAgo,
    appliedDaysAgo,
    location: "Abuja, FCT",
    personal: {
      phone: `+234 803 112 ${4490 + i * 37}`,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
      dob: `${14 + (i % 14)} Mar ${1991 - (i % 9)}`,
      identity: `NIN · •••• •••• ${4821 - i * 13}`,
    },
    vehicle: {
      type: "Car · Economy",
      makeModel,
      year: String(2019 - (i % 7)),
      colour: ["Silver", "Black", "White", "Blue"][i % 4],
      plate,
      rideTypes: "Economy, premium",
    },
    documents,
    activity: [
      ...verifiedEntries,
      {
        id: `act-${i}-face`,
        actor: "Roelit",
        text: "completed the face match · 92%",
        time: `${appliedAgo}, 10:44 AM`,
      },
      {
        id: `act-${i}-sub`,
        actor: name,
        text: "submitted the application",
        time: `${appliedAgo}, 10:42 AM`,
        muted: true,
      },
    ],
  };
}

export const verificationApplicants: Applicant[] = rows.map(build);
