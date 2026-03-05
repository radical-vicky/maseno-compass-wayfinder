import React from "react";
import { motion } from "framer-motion";
import { Facility, CATEGORY_LABELS, CATEGORY_COLORS } from "@/types/campus";
import { MapPin, Navigation, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FacilityListProps {
  facilities: Facility[];
  selectedId: string | null;
  onSelect: (f: Facility) => void;
  onGetDirections: (f: Facility) => void;
}

const FacilityList: React.FC<FacilityListProps> = ({ facilities, selectedId, onSelect, onGetDirections }) => {
  if (facilities.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground font-body">
        <MapPin className="h-8 w-8 mx-auto mb-2 opacity-40" />
        <p className="text-sm">No facilities found</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 scrollbar-thin">
      {facilities.map((f, i) => {
        const isSelected = f.id === selectedId;
        return (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(f)}
            className={`
              group p-3 rounded-lg cursor-pointer transition-all duration-200
              ${isSelected
                ? "bg-primary/10 border border-primary/30 shadow-card"
                : "bg-card border border-transparent hover:border-border hover:shadow-card"
              }
            `}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[f.category] }}
                  />
                  <h4 className="font-display font-semibold text-sm truncate text-foreground">
                    {f.name}
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground font-body ml-4">
                  {CATEGORY_LABELS[f.category]}
                </p>
                {isSelected && (
                  <p className="text-xs text-muted-foreground font-body mt-1 ml-4">
                    {f.description}
                  </p>
                )}
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  onGetDirections(f);
                }}
              >
                <Navigation className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FacilityList;
