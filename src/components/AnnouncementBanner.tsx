import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Info, X, Megaphone } from "lucide-react";
import { useAnnouncements } from "@/hooks/useAnnouncements";
import { Button } from "@/components/ui/button";

const TYPE_STYLES: Record<string, { icon: React.ElementType; bg: string; border: string; text: string }> = {
  info: { icon: Info, bg: "bg-primary/10", border: "border-primary/30", text: "text-primary" },
  warning: { icon: AlertTriangle, bg: "bg-secondary/10", border: "border-secondary/30", text: "text-secondary-foreground" },
  urgent: { icon: Megaphone, bg: "bg-destructive/10", border: "border-destructive/30", text: "text-destructive" },
};

const AnnouncementBanner: React.FC = () => {
  const { data: announcements = [] } = useAnnouncements();
  const [dismissed, setDismissed] = React.useState<Set<string>>(new Set());

  const visible = announcements.filter((a) => !dismissed.has(a.id));
  if (visible.length === 0) return null;

  return (
    <div className="space-y-0">
      <AnimatePresence>
        {visible.map((a) => {
          const style = TYPE_STYLES[a.type] || TYPE_STYLES.info;
          const Icon = style.icon;
          return (
            <motion.div
              key={a.id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`overflow-hidden border-b ${style.border} ${style.bg}`}
            >
              <div className="flex items-center gap-3 px-4 py-2.5">
                <Icon className={`h-4 w-4 shrink-0 ${style.text}`} />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-display font-bold text-foreground mr-2">{a.title}</span>
                  <span className="text-xs font-body text-muted-foreground">{a.message}</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 shrink-0"
                  onClick={() => setDismissed((s) => new Set(s).add(a.id))}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default AnnouncementBanner;
