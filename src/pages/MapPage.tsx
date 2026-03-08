import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Navigation2, ArrowLeft, Clock, Phone, Users, ChevronDown, ChevronUp, Heart, LogIn, LogOut, Loader2, Star, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import CampusMap from "@/components/CampusMap";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import FacilityList from "@/components/FacilityList";
import DirectionsPanel from "@/components/DirectionsPanel";
import ThemeToggle from "@/components/ThemeToggle";
import { Facility, FacilityCategory } from "@/types/campus";
import { getRoute } from "@/data/campusData";
import { useFacilities } from "@/hooks/useFacilities";
import { useFavorites } from "@/hooks/useFavorites";
import { useAuth } from "@/hooks/useAuth";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import AnnouncementBanner from "@/components/AnnouncementBanner";

const MapPage = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isAdmin } = useIsAdmin();
  const { data: facilities = [], isLoading } = useFacilities();
  const { isFavorite, toggleFavorite, favorites } = useFavorites();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FacilityCategory | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [routeFrom, setRouteFrom] = useState<Facility | null>(null);
  const [routeTo, setRouteTo] = useState<Facility | null>(null);
  const [showDirections, setShowDirections] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [detailExpanded, setDetailExpanded] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filtered = useMemo(() => {
    return facilities.filter((f) => {
      const matchSearch =
        !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.description.toLowerCase().includes(search.toLowerCase()) ||
        f.rooms?.some(r => r.name.toLowerCase().includes(search.toLowerCase()));
      const matchCategory = !category || f.category === category;
      const matchFavorites = !showFavoritesOnly || isFavorite(f.id);
      return matchSearch && matchCategory && matchFavorites;
    });
  }, [search, category, facilities, showFavoritesOnly, isFavorite]);

  const route = useMemo(() => {
    if (routeFrom && routeTo) return getRoute(routeFrom.id, routeTo.id);
    return null;
  }, [routeFrom, routeTo]);

  const handleSelectFacility = useCallback((f: Facility) => {
    setSelectedFacility(f);
    setDetailExpanded(false);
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-3" />
          <p className="text-sm text-muted-foreground font-body">Loading campus data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 h-14 border-b border-border bg-card shrink-0 z-20">
        <div className="flex items-center gap-3">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm leading-tight text-foreground">Maseno University</h1>
            <p className="text-[11px] text-muted-foreground font-body">Campus Navigation System</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          {user ? (
            <div className="flex items-center gap-1">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate("/profile")}>
                <User className="h-3.5 w-3.5" />
              </Button>
              {isAdmin && (
                <Button size="sm" variant="ghost" className="h-8 gap-1.5 text-xs" onClick={() => navigate("/admin")}>
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              )}
              <Button size="sm" variant="ghost" className="h-8 gap-1.5 text-xs" onClick={() => signOut()}>
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          ) : (
            <Button size="sm" variant="ghost" className="h-8 gap-1.5 text-xs" onClick={() => navigate("/auth")}>
              <LogIn className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign In</span>
            </Button>
          )}
          <Button size="sm" variant="ghost" className="lg:hidden" onClick={() => setPanelOpen(!panelOpen)}>
            {panelOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      <AnnouncementBanner />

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
                <SearchBar value={search} onChange={setSearch} />

                {/* Favorites filter */}
                {user && favorites.length > 0 && (
                  <Button
                    variant={showFavoritesOnly ? "default" : "outline"}
                    size="sm"
                    className="w-full gap-2 text-xs"
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  >
                    <Star className={`h-3.5 w-3.5 ${showFavoritesOnly ? "fill-current" : ""}`} />
                    {showFavoritesOnly ? "Show All Facilities" : `My Favorites (${favorites.length})`}
                  </Button>
                )}

                <div>
                  <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">Categories</h3>
                  <CategoryFilter selected={category} onSelect={setCategory} />
                </div>

                {showDirections && (
                  <div className="space-y-3">
                    <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider">Get Directions</h3>
                    <div className="space-y-2">
                      <Select value={routeFrom?.id || ""} onValueChange={(v) => setRouteFrom(facilities.find((f) => f.id === v) || null)}>
                        <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Starting point..." /></SelectTrigger>
                        <SelectContent>
                          {facilities.map((f) => (<SelectItem key={f.id} value={f.id} className="text-xs">{f.name}</SelectItem>))}
                        </SelectContent>
                      </Select>
                      <Select value={routeTo?.id || ""} onValueChange={(v) => setRouteTo(facilities.find((f) => f.id === v) || null)}>
                        <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Destination..." /></SelectTrigger>
                        <SelectContent>
                          {facilities.map((f) => (<SelectItem key={f.id} value={f.id} className="text-xs">{f.name}</SelectItem>))}
                        </SelectContent>
                      </Select>
                    </div>
                    {route && <DirectionsPanel route={route} onClose={handleCloseDirections} />}
                  </div>
                )}

                {!showDirections && (
                  <Button variant="outline" size="sm" className="w-full gap-2 text-xs" onClick={() => setShowDirections(true)}>
                    <Navigation2 className="h-3.5 w-3.5" />
                    Get Directions
                  </Button>
                )}

                <div>
                  <h3 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Facilities ({filtered.length})
                  </h3>
                  <FacilityList
                    facilities={filtered}
                    selectedId={selectedFacility?.id || null}
                    onSelect={handleSelectFacility}
                    onGetDirections={handleGetDirections}
                    isFavorite={user ? isFavorite : undefined}
                    onToggleFavorite={user ? toggleFavorite : undefined}
                  />
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Map */}
        <main className="flex-1 relative overflow-hidden">
          <CampusMap
            facilities={facilities}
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
                className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-card border border-border rounded-xl shadow-elevated overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-foreground">{selectedFacility.name}</h3>
                      <p className="text-xs text-muted-foreground font-body mt-0.5">{selectedFacility.description}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {user && (
                        <Button
                          size="sm" variant="ghost" className="h-7 w-7 p-0 shrink-0"
                          onClick={() => toggleFavorite(selectedFacility.id)}
                        >
                          <Heart className={`h-4 w-4 ${isFavorite(selectedFacility.id) ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                        </Button>
                      )}
                      {(selectedFacility.rooms || selectedFacility.operatingHours) && (
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0 shrink-0" onClick={() => setDetailExpanded(!detailExpanded)}>
                          {detailExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0 shrink-0" onClick={() => setSelectedFacility(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-2">
                    {selectedFacility.operatingHours && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {selectedFacility.operatingHours}
                      </div>
                    )}
                    {selectedFacility.contactInfo && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" /> {selectedFacility.contactInfo}
                      </div>
                    )}
                    {selectedFacility.rooms && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="h-3 w-3" /> {selectedFacility.rooms.length} rooms
                      </div>
                    )}
                  </div>

                  <Button
                    size="sm"
                    className="mt-3 w-full gap-2 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => handleGetDirections(selectedFacility)}
                  >
                    <Navigation2 className="h-3.5 w-3.5" />
                    Get Directions Here
                  </Button>
                </div>

                <AnimatePresence>
                  {detailExpanded && selectedFacility.rooms && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border"
                    >
                      <div className="p-4 pt-3 space-y-1.5 max-h-48 overflow-y-auto scrollbar-thin">
                        <p className="text-[11px] font-display font-semibold text-muted-foreground uppercase tracking-wider">Rooms & Spaces</p>
                        {selectedFacility.rooms.map((room) => (
                          <div key={room.id} className="flex items-center justify-between py-1.5 px-2 rounded bg-muted/50 text-xs font-body">
                            <div>
                              <span className="font-medium text-foreground">{room.name}</span>
                              <span className="text-muted-foreground ml-2">· {room.floor}</span>
                            </div>
                            {room.capacity && (
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Users className="h-3 w-3" /> {room.capacity}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {!panelOpen && (
            <Button size="sm" className="absolute top-4 left-4 lg:hidden shadow-elevated bg-primary text-primary-foreground" onClick={() => setPanelOpen(true)}>
              <Menu className="h-4 w-4 mr-1" />
              Search
            </Button>
          )}
        </main>
      </div>
    </div>
  );
};

export default MapPage;
