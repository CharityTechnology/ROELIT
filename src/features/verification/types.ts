export type ApplicantStatus = "Pending" | "In review" | "Info requested" | "Rejected" | "Verified";
export type DocumentStatus = "Pending" | "In review" | "Verified" | "Rejected";
export type DocumentKind = "photo" | "id" | "licence" | "registration" | "vehicle-photos";
export type DocumentDecision = "Verified" | "Rejected";

export type RejectValues = { reason: string; message: string };
export type RequestInfoValues = { documentIds: string[]; message: string };

export type VerificationDocument = {
  id: string;
  kind: DocumentKind;
  name: string;
  meta: string;
  status: DocumentStatus;
  previewUrl?: string;
};

export type ActivityEntry = {
  id: string;
  actor: string;
  text: string;
  time: string;
  muted?: boolean;
};

export type Applicant = {
  id: string;
  driverId: string;
  name: string;
  status: ApplicantStatus;
  appliedAgo: string;
  appliedDaysAgo: number;
  location: string;
  personal: { phone: string; email: string; dob: string; identity: string };
  vehicle: {
    type: string;
    makeModel: string;
    year: string;
    colour: string;
    plate: string;
    rideTypes: string;
  };
  documents: VerificationDocument[];
  activity: ActivityEntry[];
};
export type RuleLimits = {
  minFaceMatch: number;
  oldestVehicleYear: number;
  minLicenceValidity: number;
  gracePeriod: number;
  maxResubmissions: number;
  reviewTarget: number;
};

export type VerificationRules = {
  toggles: Record<string, boolean>;
  limits: RuleLimits;
  lastEdited: string;
};
