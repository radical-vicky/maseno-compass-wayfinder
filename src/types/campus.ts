export interface Room {
  id: string;
  name: string;
  floor: string;
  type: "classroom" | "office" | "lab" | "study-room" | "meeting-room" | "other";
  capacity?: number;
}

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  description: string;
  floor?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  operatingHours?: string;
  rooms?: Room[];
  contactInfo?: string;
  imageUrl?: string;
}

export type FacilityCategory =
  | "lecture-hall"
  | "office"
  | "laboratory"
  | "library"
  | "hostel"
  | "cafeteria"
  | "recreation"
  | "admin"
  | "gate"
  | "parking";

export interface RouteStep {
  instruction: string;
  distance: string;
}

export interface Route {
  from: string;
  to: string;
  steps: RouteStep[];
  totalDistance: string;
  estimatedTime: string;
}

export const CATEGORY_LABELS: Record<FacilityCategory, string> = {
  "lecture-hall": "Lecture Halls",
  office: "Offices",
  laboratory: "Laboratories",
  library: "Libraries",
  hostel: "Hostels",
  cafeteria: "Cafeterias",
  recreation: "Recreation",
  admin: "Administration",
  gate: "Gates",
  parking: "Parking",
};

export const CATEGORY_COLORS: Record<FacilityCategory, string> = {
  "lecture-hall": "hsl(187, 80%, 38%)",
  office: "hsl(200, 60%, 50%)",
  laboratory: "hsl(280, 50%, 55%)",
  library: "hsl(40, 90%, 55%)",
  hostel: "hsl(20, 70%, 55%)",
  cafeteria: "hsl(340, 60%, 55%)",
  recreation: "hsl(100, 45%, 45%)",
  admin: "hsl(230, 50%, 55%)",
  gate: "hsl(0, 0%, 50%)",
  parking: "hsl(170, 40%, 45%)",
};
