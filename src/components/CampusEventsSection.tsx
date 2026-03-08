import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Tag } from "lucide-react";
import { useCampusEvents } from "@/hooks/useCampusEvents";
import { format } from "date-fns";

const CATEGORY_COLORS: Record<string, string> = {
  academic: "bg-primary/10 text-primary",
  sports: "bg-destructive/10 text-destructive",
  career: "bg-secondary/10 text-secondary-foreground",
  culture: "bg-accent/10 text-accent-foreground",
  general: "bg-muted text-muted-foreground",
};

const CampusEventsSection: React.FC = () => {
  const { data: events = [], isLoading } = useCampusEvents();

  if (isLoading || events.length === 0) return null;

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">
            Upcoming Campus Events
          </h2>
          <p className="text-muted-foreground font-body text-sm sm:text-lg max-w-2xl mx-auto px-2">
            Stay updated with what's happening at Maseno University.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border rounded-xl p-4 sm:p-5 shadow-card hover:shadow-elevated transition-shadow"
            >
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-display font-semibold uppercase tracking-wider ${CATEGORY_COLORS[event.category] || CATEGORY_COLORS.general}`}>
                  <Tag className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  {event.category}
                </span>
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-foreground mb-1.5 sm:mb-2 line-clamp-1">{event.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-body mb-2 sm:mb-3 line-clamp-2">{event.description}</p>
              <div className="flex flex-col gap-1 sm:gap-1.5 text-[11px] sm:text-xs text-muted-foreground font-body">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary shrink-0" />
                  <span className="truncate">{format(new Date(event.event_date), "EEE, MMM d 'at' h:mm a")}</span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusEventsSection;