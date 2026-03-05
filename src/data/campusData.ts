import { Facility, Route } from "@/types/campus";

export const facilities: Facility[] = [
  // Gates
  { id: "main-gate", name: "Main Gate", category: "gate", description: "Main entrance to Maseno University", x: 50, y: 400, width: 40, height: 25, operatingHours: "24/7" },
  { id: "back-gate", name: "Back Gate", category: "gate", description: "Rear campus entrance", x: 750, y: 100, width: 40, height: 25, operatingHours: "6:00 AM – 10:00 PM" },

  // Admin
  {
    id: "admin-block", name: "Administration Block", category: "admin",
    description: "Main administrative offices, VC's office, and registry",
    x: 200, y: 150, width: 90, height: 55, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    contactInfo: "+254 57 351 622",
    rooms: [
      { id: "admin-101", name: "VC's Office", floor: "1st Floor", type: "office" },
      { id: "admin-102", name: "DVC Academic Affairs", floor: "1st Floor", type: "office" },
      { id: "admin-103", name: "Registry", floor: "Ground Floor", type: "office" },
      { id: "admin-104", name: "Admissions Office", floor: "Ground Floor", type: "office" },
      { id: "admin-105", name: "HR Office", floor: "2nd Floor", type: "office" },
      { id: "admin-106", name: "Board Room", floor: "1st Floor", type: "meeting-room", capacity: 30 },
    ],
  },
  {
    id: "senate-hall", name: "Senate Hall", category: "admin",
    description: "University senate meeting hall",
    x: 310, y: 140, width: 70, height: 45, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    rooms: [
      { id: "senate-1", name: "Main Senate Chamber", floor: "1st Floor", type: "meeting-room", capacity: 100 },
      { id: "senate-2", name: "Committee Room A", floor: "Ground Floor", type: "meeting-room", capacity: 20 },
    ],
  },

  // Lecture Halls
  {
    id: "lh-1", name: "Lecture Hall 1 (LH1)", category: "lecture-hall",
    description: "Main lecture hall, capacity 500",
    x: 150, y: 280, width: 80, height: 50, operatingHours: "Mon–Sat 7:00 AM – 9:00 PM",
    rooms: [
      { id: "lh1-main", name: "LH1 Main Hall", floor: "Ground Floor", type: "classroom", capacity: 500 },
      { id: "lh1-a", name: "LH1-A Seminar Room", floor: "1st Floor", type: "classroom", capacity: 60 },
      { id: "lh1-b", name: "LH1-B Tutorial Room", floor: "1st Floor", type: "classroom", capacity: 40 },
    ],
  },
  {
    id: "lh-2", name: "Lecture Hall 2 (LH2)", category: "lecture-hall",
    description: "Large lecture hall, capacity 400",
    x: 260, y: 280, width: 80, height: 50, operatingHours: "Mon–Sat 7:00 AM – 9:00 PM",
    rooms: [
      { id: "lh2-main", name: "LH2 Main Hall", floor: "Ground Floor", type: "classroom", capacity: 400 },
      { id: "lh2-a", name: "LH2-A Seminar Room", floor: "1st Floor", type: "classroom", capacity: 50 },
    ],
  },
  {
    id: "lh-3", name: "Lecture Hall 3 (LH3)", category: "lecture-hall",
    description: "Medium lecture hall, capacity 250",
    x: 370, y: 280, width: 70, height: 45, operatingHours: "Mon–Sat 7:00 AM – 9:00 PM",
    rooms: [
      { id: "lh3-main", name: "LH3 Main Hall", floor: "Ground Floor", type: "classroom", capacity: 250 },
    ],
  },
  {
    id: "sci-complex", name: "Science Complex", category: "lecture-hall",
    description: "Science faculty lecture rooms and seminar halls",
    x: 500, y: 200, width: 100, height: 60, operatingHours: "Mon–Fri 7:00 AM – 8:00 PM",
    rooms: [
      { id: "sc-101", name: "SC 101", floor: "Ground Floor", type: "classroom", capacity: 120 },
      { id: "sc-102", name: "SC 102", floor: "Ground Floor", type: "classroom", capacity: 80 },
      { id: "sc-201", name: "SC 201", floor: "1st Floor", type: "classroom", capacity: 100 },
      { id: "sc-202", name: "SC 202 Seminar", floor: "1st Floor", type: "classroom", capacity: 40 },
    ],
  },

  // Libraries
  {
    id: "main-library", name: "Main Library", category: "library",
    description: "University main library - books, journals, and digital resources",
    x: 350, y: 170, width: 85, height: 50, operatingHours: "Mon–Sat 7:30 AM – 10:00 PM",
    rooms: [
      { id: "lib-gf", name: "General Reading Area", floor: "Ground Floor", type: "study-room", capacity: 200 },
      { id: "lib-ref", name: "Reference Section", floor: "1st Floor", type: "study-room", capacity: 80 },
      { id: "lib-period", name: "Periodicals Section", floor: "1st Floor", type: "study-room", capacity: 50 },
      { id: "lib-group", name: "Group Study Rooms", floor: "2nd Floor", type: "study-room", capacity: 30 },
    ],
  },
  {
    id: "e-library", name: "E-Library", category: "library",
    description: "Digital library with computer stations",
    x: 450, y: 170, width: 60, height: 40, operatingHours: "Mon–Fri 8:00 AM – 8:00 PM",
    rooms: [
      { id: "elib-main", name: "Computer Lab", floor: "Ground Floor", type: "lab", capacity: 60 },
      { id: "elib-media", name: "Multimedia Room", floor: "Ground Floor", type: "other", capacity: 20 },
    ],
  },

  // Laboratories
  {
    id: "chem-lab", name: "Chemistry Laboratory", category: "laboratory",
    description: "Chemistry department practical labs",
    x: 520, y: 280, width: 70, height: 45, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    rooms: [
      { id: "chem-1", name: "Organic Chemistry Lab", floor: "Ground Floor", type: "lab", capacity: 40 },
      { id: "chem-2", name: "Inorganic Chemistry Lab", floor: "1st Floor", type: "lab", capacity: 40 },
      { id: "chem-3", name: "Analytical Lab", floor: "1st Floor", type: "lab", capacity: 25 },
    ],
  },
  {
    id: "physics-lab", name: "Physics Laboratory", category: "laboratory",
    description: "Physics department practical labs",
    x: 610, y: 280, width: 70, height: 45, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    rooms: [
      { id: "phy-1", name: "Mechanics Lab", floor: "Ground Floor", type: "lab", capacity: 35 },
      { id: "phy-2", name: "Optics Lab", floor: "1st Floor", type: "lab", capacity: 30 },
      { id: "phy-3", name: "Electronics Lab", floor: "1st Floor", type: "lab", capacity: 30 },
    ],
  },
  {
    id: "bio-lab", name: "Biology Laboratory", category: "laboratory",
    description: "Biology and life sciences labs",
    x: 520, y: 340, width: 70, height: 45, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    rooms: [
      { id: "bio-1", name: "Microbiology Lab", floor: "Ground Floor", type: "lab", capacity: 35 },
      { id: "bio-2", name: "Botany Lab", floor: "1st Floor", type: "lab", capacity: 30 },
      { id: "bio-3", name: "Zoology Lab", floor: "1st Floor", type: "lab", capacity: 30 },
    ],
  },
  {
    id: "comp-lab", name: "Computer Laboratory", category: "laboratory",
    description: "ICT center and computer labs",
    x: 610, y: 200, width: 70, height: 45, operatingHours: "Mon–Sat 7:00 AM – 9:00 PM",
    rooms: [
      { id: "comp-1", name: "Lab 1 (Programming)", floor: "Ground Floor", type: "lab", capacity: 50 },
      { id: "comp-2", name: "Lab 2 (Networking)", floor: "1st Floor", type: "lab", capacity: 40 },
      { id: "comp-3", name: "Lab 3 (Multimedia)", floor: "1st Floor", type: "lab", capacity: 30 },
    ],
  },

  // Offices
  {
    id: "dean-sci", name: "Dean's Office - Science", category: "office",
    description: "Dean of School of Science",
    x: 620, y: 150, width: 60, height: 35, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    contactInfo: "+254 57 351 630",
    rooms: [
      { id: "dsci-1", name: "Dean's Suite", floor: "1st Floor", type: "office" },
      { id: "dsci-2", name: "Secretary's Office", floor: "1st Floor", type: "office" },
    ],
  },
  {
    id: "dean-arts", name: "Dean's Office - Arts", category: "office",
    description: "Dean of School of Arts and Social Sciences",
    x: 200, y: 220, width: 60, height: 35, operatingHours: "Mon–Fri 8:00 AM – 5:00 PM",
    contactInfo: "+254 57 351 635",
    rooms: [
      { id: "dart-1", name: "Dean's Suite", floor: "1st Floor", type: "office" },
      { id: "dart-2", name: "Secretary's Office", floor: "1st Floor", type: "office" },
    ],
  },
  {
    id: "finance", name: "Finance Office", category: "office",
    description: "Student finance, fees payment and bursaries",
    x: 130, y: 150, width: 60, height: 35, operatingHours: "Mon–Fri 8:00 AM – 4:30 PM",
    contactInfo: "+254 57 351 625",
    rooms: [
      { id: "fin-1", name: "Cashier", floor: "Ground Floor", type: "office" },
      { id: "fin-2", name: "Bursary Office", floor: "Ground Floor", type: "office" },
      { id: "fin-3", name: "Accounts Office", floor: "1st Floor", type: "office" },
    ],
  },

  // Hostels
  {
    id: "hostel-a", name: "Hostel A (Siriba)", category: "hostel",
    description: "Male hostel block A – 200 rooms",
    x: 150, y: 420, width: 70, height: 40, operatingHours: "24/7",
    rooms: [
      { id: "ha-gf", name: "Ground Floor Wing", floor: "Ground Floor", type: "other", capacity: 50 },
      { id: "ha-1f", name: "1st Floor Wing", floor: "1st Floor", type: "other", capacity: 50 },
      { id: "ha-2f", name: "2nd Floor Wing", floor: "2nd Floor", type: "other", capacity: 50 },
      { id: "ha-3f", name: "3rd Floor Wing", floor: "3rd Floor", type: "other", capacity: 50 },
    ],
  },
  {
    id: "hostel-b", name: "Hostel B (Mareba)", category: "hostel",
    description: "Female hostel block B – 180 rooms",
    x: 250, y: 420, width: 70, height: 40, operatingHours: "24/7",
    rooms: [
      { id: "hb-gf", name: "Ground Floor Wing", floor: "Ground Floor", type: "other", capacity: 45 },
      { id: "hb-1f", name: "1st Floor Wing", floor: "1st Floor", type: "other", capacity: 45 },
      { id: "hb-2f", name: "2nd Floor Wing", floor: "2nd Floor", type: "other", capacity: 45 },
      { id: "hb-3f", name: "3rd Floor Wing", floor: "3rd Floor", type: "other", capacity: 45 },
    ],
  },
  {
    id: "hostel-c", name: "Hostel C (New Hostels)", category: "hostel",
    description: "Mixed hostel block C – 240 rooms",
    x: 350, y: 420, width: 70, height: 40, operatingHours: "24/7",
    rooms: [
      { id: "hc-gf", name: "Ground Floor Wing", floor: "Ground Floor", type: "other", capacity: 60 },
      { id: "hc-1f", name: "1st Floor Wing", floor: "1st Floor", type: "other", capacity: 60 },
      { id: "hc-2f", name: "2nd Floor Wing", floor: "2nd Floor", type: "other", capacity: 60 },
      { id: "hc-3f", name: "3rd Floor Wing", floor: "3rd Floor", type: "other", capacity: 60 },
    ],
  },

  // Cafeterias
  {
    id: "main-cafe", name: "Main Cafeteria", category: "cafeteria",
    description: "University main dining and food court",
    x: 300, y: 370, width: 75, height: 40, operatingHours: "Mon–Sun 6:30 AM – 8:00 PM",
    rooms: [
      { id: "cafe-main", name: "Main Dining Hall", floor: "Ground Floor", type: "other", capacity: 300 },
      { id: "cafe-kitchen", name: "Kitchen", floor: "Ground Floor", type: "other" },
    ],
  },
  {
    id: "student-center", name: "Student Center Cafe", category: "cafeteria",
    description: "Snack bar and social lounge",
    x: 450, y: 400, width: 65, height: 35, operatingHours: "Mon–Sat 8:00 AM – 9:00 PM",
    rooms: [
      { id: "sc-lounge", name: "Social Lounge", floor: "Ground Floor", type: "other", capacity: 80 },
      { id: "sc-snack", name: "Snack Counter", floor: "Ground Floor", type: "other" },
    ],
  },

  // Recreation
  {
    id: "sports-field", name: "Sports Field", category: "recreation",
    description: "Football pitch, running track, and outdoor courts",
    x: 550, y: 400, width: 120, height: 70, operatingHours: "Daily 6:00 AM – 7:00 PM",
  },
  {
    id: "gym", name: "University Gymnasium", category: "recreation",
    description: "Indoor gym and fitness center",
    x: 680, y: 350, width: 60, height: 40, operatingHours: "Mon–Sat 6:00 AM – 9:00 PM",
    rooms: [
      { id: "gym-main", name: "Main Gym Floor", floor: "Ground Floor", type: "other", capacity: 50 },
      { id: "gym-cardio", name: "Cardio Section", floor: "Ground Floor", type: "other", capacity: 20 },
    ],
  },

  // Parking
  { id: "parking-a", name: "Main Parking Lot", category: "parking", description: "Staff and visitor parking area", x: 100, y: 350, width: 60, height: 35, operatingHours: "24/7" },
  { id: "parking-b", name: "Student Parking", category: "parking", description: "Student vehicle parking", x: 450, y: 450, width: 60, height: 30, operatingHours: "24/7" },
];

export function getRoute(fromId: string, toId: string): Route | null {
  const from = facilities.find((f) => f.id === fromId);
  const to = facilities.find((f) => f.id === toId);
  if (!from || !to) return null;

  const dx = Math.abs(from.x - to.x);
  const dy = Math.abs(from.y - to.y);
  const dist = Math.round(Math.sqrt(dx * dx + dy * dy) * 1.5);
  const time = Math.max(1, Math.round(dist / 80));

  const steps: { instruction: string; distance: string }[] = [];
  steps.push({ instruction: `Start at ${from.name}`, distance: "0m" });

  if (from.x !== to.x) {
    const dir = to.x > from.x ? "east" : "west";
    steps.push({ instruction: `Head ${dir} along the main walkway`, distance: `${Math.round(dx * 0.8)}m` });
  }
  if (from.y !== to.y) {
    const dir = to.y > from.y ? "south" : "north";
    steps.push({ instruction: `Turn and walk ${dir}`, distance: `${Math.round(dy * 0.8)}m` });
  }
  steps.push({ instruction: `Arrive at ${to.name}`, distance: "0m" });

  return {
    from: from.name,
    to: to.name,
    steps,
    totalDistance: `${dist}m`,
    estimatedTime: `${time} min walk`,
  };
}
