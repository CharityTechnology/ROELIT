import type { StatusTone } from "@/components/shared-components/status-badge";
import type { Applicant, ApplicantStatus, DocumentKind, DocumentStatus } from "./types";

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export const applicantTone: Record<ApplicantStatus, StatusTone> = {
  Pending: "warning",
  "In review": "info",
  "Info requested": "warning",
  Rejected: "danger",
  Verified: "success",
};

export const documentTone: Record<DocumentStatus, StatusTone> = {
  Pending: "warning",
  "In review": "info",
  Verified: "success",
  Rejected: "danger",
};

export function verifiedCount(a: Applicant) {
  return a.documents.filter((d) => d.status === "Verified").length;
}

export function cityOf(a: Applicant) {
  return a.location.split(",")[0].trim();
}

const checklists: Record<DocumentKind, string[]> = {
  licence: [
    "Name matches the profile",
    "Licence hasn’t expired",
    "Photo matches the driver photo",
    "Text is clear and readable",
  ],
  id: [
    "Name matches the profile",
    "ID number is clearly visible",
    "Front and back are both provided",
    "Text is clear and readable",
  ],
  photo: ["Face is clearly visible", "Face matches the ID photo", "No filters or obstructions"],
  registration: [
    "Plate number matches the vehicle",
    "Registration hasn’t expired",
    "Owner details are readable",
  ],
  "vehicle-photos": [
    "Plate number is visible",
    "Front, back and interior are shown",
    "Vehicle matches the make and model",
  ],
};

export function checklistFor(kind: DocumentKind) {
  return checklists[kind];
}
