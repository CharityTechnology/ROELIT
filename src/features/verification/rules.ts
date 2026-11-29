import type { RuleLimits, VerificationRules } from "./types";

export type RuleToggle = { id: string; label: string; description: string };

export const signupRules: RuleToggle[] = [
  {
    id: "driver-photo",
    label: "Driver photo",
    description: "Live capture. No glasses, good lighting, face uncovered.",
  },
  {
    id: "government-id",
    label: "Government-issued ID",
    description: "NIN or another accepted ID, number and document upload.",
  },
  {
    id: "drivers-licence",
    label: "Driver’s licence",
    description: "Front and back, licence number and expiry date.",
  },
  {
    id: "vehicle-registration",
    label: "Vehicle registration document",
    description: "Must match the plate number entered by the driver.",
  },
  {
    id: "vehicle-photos",
    label: "Vehicle photos",
    description: "Front, back and interior of the vehicle.",
  },
];

export const postApprovalRules: RuleToggle[] = [
  {
    id: "vehicle-insurance",
    label: "Vehicle insurance",
    description: "Valid third-party insurance or higher.",
  },
  {
    id: "roadworthiness",
    label: "Roadworthiness certificate",
    description: "Issued by the state vehicle inspection office.",
  },
  {
    id: "hackney-permit",
    label: "Hackney permit",
    description: "Commercial cab-use permit for the vehicle.",
  },
];

export const automaticChecks: RuleToggle[] = [
  {
    id: "face-match",
    label: "Face match",
    description: "Compare the driver photo with the ID photo. Low scores go to manual review.",
  },
  {
    id: "block-expired",
    label: "Block expired documents",
    description: "Reject uploads that have expired or expire within the minimum validity period.",
  },
  {
    id: "duplicate-check",
    label: "Duplicate check",
    description: "Flag a phone number, NIN or plate number already used by another driver.",
  },
];

export const limitFields: {
  key: keyof RuleLimits;
  label: string;
  suffix?: string;
  min: number;
  max: number;
}[] = [
  { key: "minFaceMatch", label: "Minimum face match score", suffix: "%", min: 0, max: 100 },
  {
    key: "oldestVehicleYear",
    label: "Oldest vehicle year",
    min: 1980,
    max: new Date().getFullYear(),
  },
  {
    key: "minLicenceValidity",
    label: "Minimum licence validity",
    suffix: "days",
    min: 0,
    max: 365,
  },
  { key: "gracePeriod", label: "Grace period after approval", suffix: "days", min: 0, max: 90 },
  { key: "maxResubmissions", label: "Maximum re-submissions", min: 1, max: 10 },
  { key: "reviewTarget", label: "Review target", suffix: "hours", min: 1, max: 168 },
];

export const defaultRules: VerificationRules = {
  toggles: {
    "driver-photo": true,
    "government-id": true,
    "drivers-licence": true,
    "vehicle-registration": true,
    "vehicle-photos": true,
    "vehicle-insurance": true,
    roadworthiness: true,
    "hackney-permit": false,
    "face-match": true,
    "block-expired": true,
    "duplicate-check": true,
  },
  limits: {
    minFaceMatch: 85,
    oldestVehicleYear: 2000,
    minLicenceValidity: 30,
    gracePeriod: 14,
    maxResubmissions: 3,
    reviewTarget: 24,
  },
  lastEdited: "20 Nov 2026",
};
