import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, MapPin, Image, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useFacilities } from "@/hooks/useFacilities";
import { CATEGORY_LABELS } from "@/types/campus";
import ThemeToggle from "@/components/ThemeToggle";

const GalleryPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: facilities = [], isLoading } = useFacilities();
  const [lightbox, setLightbox] = useState<{ name: string; url: string } | null>(null);

  const withImages = facilities.filter((f) => f.imageUrl);

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-3 sm:px-4 h-12 sm:h-14 border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Image className="h-4 w-4 text-primary" />
            <h1 className="font-display font-bold text-sm text-foreground">Campus Gallery</h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        {isLoading ? (
          <div className="text-center py-16 text-muted-foreground font-body text-sm">Loading...</div>
        ) : withImages.length === 0 ? (
          <div className="text-center py-16">
            <Building2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground font-body">No facility photos yet.</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground font-body mb-4">{withImages.length} facility photos</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {withImages.map((f, i) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden shadow-card cursor-pointer hover:shadow-elevated transition-shadow"
                  onClick={() => setLightbox({ name: f.name, url: f.imageUrl! })}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={f.imageUrl}
                      alt={f.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-display font-semibold text-sm text-foreground truncate">{f.name}</h3>
                    <p className="text-[11px] text-muted-foreground font-body capitalize">{CATEGORY_LABELS[f.category]}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                size="sm"
                variant="ghost"
                className="absolute -top-10 right-0 text-primary-foreground hover:text-primary-foreground/80"
                onClick={() => setLightbox(null)}
              >
                <X className="h-5 w-5" />
              </Button>
              <img
                src={lightbox.url}
                alt={lightbox.name}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-center text-primary-foreground font-display font-semibold text-sm mt-3">{lightbox.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;
