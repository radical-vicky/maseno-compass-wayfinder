import React from "react";
import { FacilityCategory, CATEGORY_LABELS } from "@/types/campus";
import {
  GraduationCap, Briefcase, FlaskConical, BookOpen,
  Home, UtensilsCrossed, Dumbbell, Building2, DoorOpen, Car,
} from "lucide-react";

const CATEGORY_ICONS: Record<FacilityCategory, React.ElementType> = {
  "lecture-hall": GraduationCap,
  office: Briefcase,
  laboratory: FlaskConical,
  library: BookOpen,
  hostel: Home,
  cafeteria: UtensilsCrossed,
  recreation: Dumbbell,
  admin: Building2,
  gate: DoorOpen,
  parking: Car,
};

interface CategoryFilterProps {
  selected: FacilityCategory | null;
  onSelect: (cat: FacilityCategory | null) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onSelect }) => {
  const categories = Object.keys(CATEGORY_LABELS) as FacilityCategory[];

  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {categories.map((cat) => {
        const Icon = CATEGORY_ICONS[cat];
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(isActive ? null : cat)}
            className={`
              inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium font-body
              transition-all duration-200 whitespace-nowrap
              ${isActive
                ? "bg-primary text-primary-foreground shadow-card"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }
            `}
          >
            <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            {CATEGORY_LABELS[cat]}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;