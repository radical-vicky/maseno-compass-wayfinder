import { Facility, Route } from "@/types/campus";

export const facilities: Facility[] = [
  // Gates
  { id: "main-gate", name: "Main Gate", category: "gate", description: "Main entrance to Maseno University", x: 50, y: 400, width: 40, height: 25 },
  { id: "back-gate", name: "Back Gate", category: "gate", description: "Rear campus entrance", x: 750, y: 100, width: 40, height: 25 },

  // Admin
  { id: "admin-block", name: "Administration Block", category: "admin", description: "Main administrative offices, VC's office, and registry", x: 200, y: 150, width: 90, height: 55 },
  { id: "senate-hall", name: "Senate Hall", category: "admin", description: "University senate meeting hall", x: 310, y: 140, width: 70, height: 45 },

  // Lecture Halls
  { id: "lh-1", name: "Lecture Hall 1 (LH1)", category: "lecture-hall", description: "Main lecture hall, capacity 500", x: 150, y: 280, width: 80, height: 50 },
  { id: "lh-2", name: "Lecture Hall 2 (LH2)", category: "lecture-hall", description: "Large lecture hall, capacity 400", x: 260, y: 280, width: 80, height: 50 },
  { id: "lh-3", name: "Lecture Hall 3 (LH3)", category: "lecture-hall", description: "Medium lecture hall, capacity 250", x: 370, y: 280, width: 70, height: 45 },
  { id: "sci-complex", name: "Science Complex", category: "lecture-hall", description: "Science faculty lecture rooms and seminar halls", x: 500, y: 200, width: 100, height: 60 },

  // Libraries
  { id: "main-library", name: "Main Library", category: "library", description: "University main library - books, journals, and digital resources", x: 350, y: 170, width: 85, height: 50 },
  { id: "e-library", name: "E-Library", category: "library", description: "Digital library with computer stations", x: 450, y: 170, width: 60, height: 40 },

  // Laboratories
  { id: "chem-lab", name: "Chemistry Laboratory", category: "laboratory", description: "Chemistry department practical labs", x: 520, y: 280, width: 70, height: 45 },
  { id: "physics-lab", name: "Physics Laboratory", category: "laboratory", description: "Physics department practical labs", x: 610, y: 280, width: 70, height: 45 },
  { id: "bio-lab", name: "Biology Laboratory", category: "laboratory", description: "Biology and life sciences labs", x: 520, y: 340, width: 70, height: 45 },
  { id: "comp-lab", name: "Computer Laboratory", category: "laboratory", description: "ICT center and computer labs", x: 610, y: 200, width: 70, height: 45 },

  // Offices
  { id: "dean-sci", name: "Dean's Office - Science", category: "office", description: "Dean of School of Science", x: 620, y: 150, width: 60, height: 35 },
  { id: "dean-arts", name: "Dean's Office - Arts", category: "office", description: "Dean of School of Arts and Social Sciences", x: 200, y: 220, width: 60, height: 35 },
  { id: "finance", name: "Finance Office", category: "office", description: "Student finance, fees payment and bursaries", x: 130, y: 150, width: 60, height: 35 },

  // Hostels
  { id: "hostel-a", name: "Hostel A (Siriba)", category: "hostel", description: "Male hostel block A", x: 150, y: 420, width: 70, height: 40 },
  { id: "hostel-b", name: "Hostel B (Mareba)", category: "hostel", description: "Female hostel block B", x: 250, y: 420, width: 70, height: 40 },
  { id: "hostel-c", name: "Hostel C (New Hostels)", category: "hostel", description: "Mixed hostel block C", x: 350, y: 420, width: 70, height: 40 },

  // Cafeterias
  { id: "main-cafe", name: "Main Cafeteria", category: "cafeteria", description: "University main dining and food court", x: 300, y: 370, width: 75, height: 40 },
  { id: "student-center", name: "Student Center Cafe", category: "cafeteria", description: "Snack bar and social lounge", x: 450, y: 400, width: 65, height: 35 },

  // Recreation
  { id: "sports-field", name: "Sports Field", category: "recreation", description: "Football pitch, running track, and outdoor courts", x: 550, y: 400, width: 120, height: 70 },
  { id: "gym", name: "University Gymnasium", category: "recreation", description: "Indoor gym and fitness center", x: 680, y: 350, width: 60, height: 40 },

  // Parking
  { id: "parking-a", name: "Main Parking Lot", category: "parking", description: "Staff and visitor parking area", x: 100, y: 350, width: 60, height: 35 },
  { id: "parking-b", name: "Student Parking", category: "parking", description: "Student vehicle parking", x: 450, y: 450, width: 60, height: 30 },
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
