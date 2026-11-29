export type DeclineValues = { reason: string; feedback: string };

export type CommunityDocument = {
  id: string;
  name: string;
  fileName: string;
  size: string;
  checked: boolean;
};

export type Community = {
  id: string;
  name: string;
  status: string;
  type: string;
  location: string;
  city: string;
  organisationName: string;
  address: string;
  officialEmail: string;
  officialPhone: string;
  repName: string;
  repRole: string;
  adminName: string;
  adminRole: string;
  adminPhone: string;
  adminEmail: string;
  submittedAt: string;
  verifiedAt?: string;
  documents: CommunityDocument[];
  serviceArea: string;
  whoCanJoin: string;
  joiningMode: string;
  joining: string;
  payment: string;
  members: number;
  drivers: number;
  riders: number;
  ridesThisMonth: number;
  pendingRequests: number;
  declineReason?: string;
  declineFeedback?: string;
};
