import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Facility, CATEGORY_LABELS, CATEGORY_COLORS } from "@/types/campus";
import { MapPin, Navigation, Clock, Phone, Users, ChevronDown, ChevronUp, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FacilityListProps {
  facilities: Facility[];
  selectedId: string | null;
  onSelect: (f: Facility) => void;
  onGetDirections: (f: Facility) => void;
  isFavorite?: (id: string) => boolean;
  onToggleFavorite?: (id: string) => void;
}

const FacilityList: React.FC<FacilityListProps> = ({ facilities, selectedId, onSelect, onGetDirections, isFavorite, onToggleFavorite }) => {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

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
        const isExpanded = expandedId === f.id;
        const hasDetails = f.rooms || f.operatingHours || f.contactInfo;

        return (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={`group rounded-lg cursor-pointer transition-all duration-200
              ${isSelected ? "bg-primary/10 border border-primary/30 shadow-card" : "bg-card border border-transparent hover:border-border hover:shadow-card"}`}
          >
            <div className="p-3" onClick={() => onSelect(f)}>
              <div className="flex items-start gap-2.5">
                {/* Thumbnail */}
                {f.imageUrl ? (
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-muted">
                    <img src={f.imageUrl} alt={f.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg shrink-0 bg-muted flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-muted-foreground/40" />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: CATEGORY_COLORS[f.category] }} />
                    <h4 className="font-display font-semibold text-sm truncate text-foreground">{f.name}</h4>
                    {isFavorite && isFavorite(f.id) && <Heart className="h-3 w-3 fill-destructive text-destructive shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground font-body ml-4">{CATEGORY_LABELS[f.category]}</p>
                  {isSelected && <p className="text-xs text-muted-foreground font-body mt-1 ml-4">{f.description}</p>}
                  {isSelected && f.operatingHours && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-body mt-1 ml-4">
                      <Clock className="h-3 w-3" />{f.operatingHours}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {onToggleFavorite && (
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => { e.stopPropagation(); onToggleFavorite(f.id); }}>
                      <Heart className={`h-3.5 w-3.5 ${isFavorite?.(f.id) ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                    </Button>
                  )}
                  {hasDetails && isSelected && (
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-muted-foreground"
                      onClick={(e) => { e.stopPropagation(); setExpandedId(isExpanded ? null : f.id); }}>
                      {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                    onClick={(e) => { e.stopPropagation(); onGetDirections(f); }}>
                    <Navigation className="h-3.5 w-3.5" />
                  </Button>
                </div>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {isExpanded && f.rooms && f.rooms.length > 0 && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-border">
                  <div className="p-3 pt-2 space-y-1.5">
                    <p className="text-[11px] font-display font-semibold text-muted-foreground uppercase tracking-wider">Rooms & Spaces</p>
                    {f.rooms.map((room) => (
                      <div key={room.id} className="flex items-center justify-between py-1 px-2 rounded bg-muted/50 text-xs font-body">
                        <div>
                          <span className="font-medium text-foreground">{room.name}</span>
                          <span className="text-muted-foreground ml-2">· {room.floor}</span>
                        </div>
                        {room.capacity && (
                          <div className="flex items-center gap-1 text-muted-foreground"><Users className="h-3 w-3" />{room.capacity}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FacilityList;
