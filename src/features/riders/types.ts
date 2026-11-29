export type RiderStatus = "Active" | "Suspended";
export type RiderTripStatus = "Completed" | "Cancelled";

export type SuspendValues = { reason: string; message: string; notify: boolean };

export type RiderTrip = {
  id: string;
  route: string;
  meta: string;
  status: RiderTripStatus;
};

export type Rider = {
  id: string;
  riderId: string;
  name: string;
  status: RiderStatus;
  phone: string;
  email: string;
  location: string;
  joinedAt: string;
  trips: number;
  rating: string;
  totalSpent: number;
  cancellationRate: string;
  paymentMethod: string;
  communities: string[];
  recentTrips: RiderTrip[];
  openTickets: number;
  safetyReports: number;
  lastActive: string;
};
