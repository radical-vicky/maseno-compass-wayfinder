import React from "react";
import { motion } from "framer-motion";
import { Route } from "@/types/campus";
import { ArrowRight, Clock, Ruler, X, CircleDot, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DirectionsPanelProps {
  route: Route;
  onClose: () => void;
}

const DirectionsPanel: React.FC<DirectionsPanelProps> = ({ route, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border shadow-elevated p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-bold text-sm text-foreground">Directions</h3>
        <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* From/To */}
      <div className="flex items-center gap-2 mb-3 text-xs font-body">
        <CircleDot className="h-4 w-4 text-primary shrink-0" />
        <span className="truncate font-medium text-foreground">{route.from}</span>
        <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
        <MapPin className="h-4 w-4 text-accent shrink-0" />
        <span className="truncate font-medium text-foreground">{route.to}</span>
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Ruler className="h-3.5 w-3.5" />
          {route.totalDistance}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          {route.estimatedTime}
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-0">
        {route.steps.map((step, i) => (
          <div key={i} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full border-2 shrink-0 ${
                  i === 0
                    ? "bg-primary border-primary"
                    : i === route.steps.length - 1
                    ? "bg-accent border-accent"
                    : "bg-card border-primary"
                }`}
              />
              {i < route.steps.length - 1 && (
                <div className="w-0.5 flex-1 bg-border min-h-[20px]" />
              )}
            </div>
            <div className="pb-3">
              <p className="text-xs font-body font-medium text-foreground">{step.instruction}</p>
              {step.distance !== "0m" && (
                <p className="text-[11px] text-muted-foreground">{step.distance}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default DirectionsPanel;
