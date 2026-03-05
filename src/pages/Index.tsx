import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Navigation2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CampusMap from "@/components/CampusMap";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import FacilityList from "@/components/FacilityList";
import DirectionsPanel from "@/components/DirectionsPanel";
import { Facility, FacilityCategory } from "@/types/campus";
import { facilities, getRoute } from "@/data/campusData";

const Index = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FacilityCategory | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [routeFrom, setRouteFrom] = useState<Facility | null>(null);
  const [routeTo, setRouteTo] = useState<Facility | null>(null);
  const [showDirections, setShowDirections] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  const filtered = useMemo(() => {
    return facilities.filter((f) => {
      const matchSearch =
        !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !category || f.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const route = useMemo(() => {
    if (routeFrom && routeTo) return getRoute(routeFrom.id, routeTo.id);
    return null;
  }, [routeFrom, routeTo]);

  const handleSelectFacility = useCallback((f: Facility) => {
    setSelectedFacility(f);
  }, []);

  const handleGetDirections = useCallback((f: Facility) => {
    setRouteTo(f);
    setShowDirections(true);
  }, []);

  const handleCloseDirections = useCallback(() => {
    setShowDirections(false);
    setRouteFrom(null);
    setRouteTo(null);
  }, []);

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 h-14 border-b border-border bg-card shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm leading-tight text-foreground">Maseno University</h1>
            <p className="text-[11px] text-muted-foreground font-body">Campus Navigation System</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="lg:hidden"
          onClick={() => setPanelOpen(!panelOpen)}
        >
          {panelOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Side Panel */}
        <AnimatePresence>
          {panelOpen && (
            <motion.aside
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="absolute lg:relative z-10 w-[320px] h-full bg-card border-r border-border flex flex-col shrink-0 shadow-elevated lg:shadow-none"
            >
              <div className="p-4 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                {/* Search */}
                <SearchBar value={search} onChange={setSearch} />

                {/* Categories */}
                <div>
                  <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Categories
                  </h3>
                  <CategoryFilter selected={category} onSelect={setCategory} />
                </div>

                {/* Directions */}
                {showDirections && (
                  <div className="space-y-3">
                    <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider">
                      Get Directions
                    </h3>
                    <div className="space-y-2">
                      <Select
                        value={routeFrom?.id || ""}
                        onValueChange={(v) => setRouteFrom(facilities.find((f) => f.id === v) || null)}
                      >
                        <SelectTrigger className="h-9 text-xs">
                          <SelectValue placeholder="Starting point..." />
                        </SelectTrigger>
                        <SelectContent>
                          {facilities.map((f) => (
                            <SelectItem key={f.id} value={f.id} className="text-xs">
                              {f.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={routeTo?.id || ""}
                        onValueChange={(v) => setRouteTo(facilities.find((f) => f.id === v) || null)}
                      >
                        <SelectTrigger className="h-9 text-xs">
                          <SelectValue placeholder="Destination..." />
                        </SelectTrigger>
                        <SelectContent>
                          {facilities.map((f) => (
                            <SelectItem key={f.id} value={f.id} className="text-xs">
                              {f.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {route && <DirectionsPanel route={route} onClose={handleCloseDirections} />}
                  </div>
                )}

                {!showDirections && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-2 text-xs"
                    onClick={() => setShowDirections(true)}
                  >
                    <Navigation2 className="h-3.5 w-3.5" />
                    Get Directions
                  </Button>
                )}

                {/* Facility list */}
                <div>
                  <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Facilities ({filtered.length})
                  </h3>
                  <FacilityList
                    facilities={filtered}
                    selectedId={selectedFacility?.id || null}
                    onSelect={handleSelectFacility}
                    onGetDirections={handleGetDirections}
                  />
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Map */}
        <main className="flex-1 relative overflow-hidden">
          <CampusMap
            selectedFacility={selectedFacility}
            routeFrom={routeFrom}
            routeTo={routeTo}
            onSelectFacility={handleSelectFacility}
            highlightedCategory={category}
          />

          {/* Selected facility floating card */}
          <AnimatePresence>
            {selectedFacility && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-card border border-border rounded-xl shadow-elevated p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-foreground">{selectedFacility.name}</h3>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">{selectedFacility.description}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 w-7 p-0 shrink-0"
                    onClick={() => setSelectedFacility(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  size="sm"
                  className="mt-3 w-full gap-2 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => handleGetDirections(selectedFacility)}
                >
                  <Navigation2 className="h-3.5 w-3.5" />
                  Get Directions Here
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile toggle */}
          {!panelOpen && (
            <Button
              size="sm"
              className="absolute top-4 left-4 lg:hidden shadow-elevated bg-primary text-primary-foreground"
              onClick={() => setPanelOpen(true)}
            >
              <Menu className="h-4 w-4 mr-1" />
              Search
            </Button>
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
