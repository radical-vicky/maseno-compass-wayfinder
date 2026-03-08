import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Navigation2, ArrowLeft, Clock, Phone, Users, ChevronDown, ChevronUp, Heart, LogIn, LogOut, Loader2, Star, Image } from "lucide-react";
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
import UserAvatar from "@/components/UserAvatar";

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
  const [panelOpen, setPanelOpen] = useState(false);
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
    // Close panel on mobile when facility selected
    if (window.innerWidth < 1024) setPanelOpen(false);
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
    <div className="flex flex-col h-[100dvh] w-full overflow-hidden bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-2 sm:px-4 h-12 sm:h-14 border-b border-border bg-card shrink-0 z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 shrink-0" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-xs sm:text-sm leading-tight text-foreground truncate">Maseno University</h1>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground font-body truncate">Campus Navigation</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <ThemeToggle />
          {user ? (
            <>
              <UserAvatar />
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate("/gallery")}>
                <Image className="h-3.5 w-3.5" />
              </Button>
              {isAdmin && (
                <Button size="sm" variant="ghost" className="h-8 px-2 gap-1 text-[11px] hidden sm:inline-flex" onClick={() => navigate("/admin")}>
                  Admin
                </Button>
              )}
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => signOut()}>
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" className="h-8 px-2 gap-1 text-[11px]" onClick={() => navigate("/auth")}>
              <LogIn className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign In</span>
            </Button>
          )}
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 lg:hidden" onClick={() => setPanelOpen(!panelOpen)}>
            {panelOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      <AnnouncementBanner />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Side Panel - overlay on mobile, inline on desktop */}
        <AnimatePresence>
          {(panelOpen || typeof window !== "undefined") && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: panelOpen ? 0 : -300, opacity: panelOpen ? 1 : 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="absolute lg:relative z-10 w-[280px] sm:w-[320px] h-full bg-card border-r border-border flex flex-col shrink-0 shadow-elevated lg:shadow-none pointer-events-auto lg:!flex lg:!translate-x-0 lg:!opacity-100"
              style={{ display: panelOpen ? "flex" : undefined }}
            >
              {/* Close button mobile */}
              <div className="flex items-center justify-between p-3 border-b border-border lg:hidden">
                <span className="font-display font-semibold text-sm text-foreground">Search & Filter</span>
                <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setPanelOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-3 sm:p-4 space-y-3 sm:space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                <SearchBar value={search} onChange={setSearch} />

                {user && favorites.length > 0 && (
                  <Button
                    variant={showFavoritesOnly ? "default" : "outline"}
                    size="sm"
                    className="w-full gap-2 text-xs"
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  >
                    <Star className={`h-3.5 w-3.5 ${showFavoritesOnly ? "fill-current" : ""}`} />
                    {showFavoritesOnly ? "Show All" : `Favorites (${favorites.length})`}
                  </Button>
                )}

                <div>
                  <h3 className="font-display font-semibold text-[11px] text-muted-foreground uppercase tracking-wider mb-2">Categories</h3>
                  <CategoryFilter selected={category} onSelect={setCategory} />
                </div>

                {showDirections && (
                  <div className="space-y-2 sm:space-y-3">
                    <h3 className="font-display font-semibold text-[11px] text-muted-foreground uppercase tracking-wider">Get Directions</h3>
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
                  <h3 className="font-display font-semibold text-[11px] text-muted-foreground uppercase tracking-wider mb-2">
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

        {/* Overlay backdrop on mobile */}
        {panelOpen && (
          <div
            className="absolute inset-0 z-[5] bg-foreground/20 lg:hidden"
            onClick={() => setPanelOpen(false)}
          />
        )}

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
                className="absolute bottom-2 sm:bottom-4 left-2 right-2 sm:left-4 sm:right-4 md:left-auto md:right-4 md:w-80 lg:w-96 bg-card border border-border rounded-xl shadow-elevated overflow-hidden max-h-[50vh]"
              >
                {/* Facility image */}
                {selectedFacility.imageUrl && (
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={selectedFacility.imageUrl}
                      alt={selectedFacility.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-3 sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-foreground truncate">{selectedFacility.name}</h3>
                      <p className="text-[11px] sm:text-xs text-muted-foreground font-body mt-0.5 line-clamp-2">{selectedFacility.description}</p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {user && (
                        <Button
                          size="sm" variant="ghost" className="h-7 w-7 p-0"
                          onClick={() => toggleFavorite(selectedFacility.id)}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFavorite(selectedFacility.id) ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                        </Button>
                      )}
                      {(selectedFacility.rooms || selectedFacility.operatingHours) && (
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setDetailExpanded(!detailExpanded)}>
                          {detailExpanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setSelectedFacility(null)}>
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:gap-3 mt-2">
                    {selectedFacility.operatingHours && (
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 shrink-0" /> <span className="truncate">{selectedFacility.operatingHours}</span>
                      </div>
                    )}
                    {selectedFacility.contactInfo && (
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-muted-foreground">
                        <Phone className="h-3 w-3 shrink-0" /> {selectedFacility.contactInfo}
                      </div>
                    )}
                    {selectedFacility.rooms && (
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-muted-foreground">
                        <Users className="h-3 w-3 shrink-0" /> {selectedFacility.rooms.length} rooms
                      </div>
                    )}
                  </div>

                  <Button
                    size="sm"
                    className="mt-2 sm:mt-3 w-full gap-2 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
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
                      <div className="p-3 sm:p-4 pt-2 sm:pt-3 space-y-1.5 max-h-36 sm:max-h-48 overflow-y-auto scrollbar-thin">
                        <p className="text-[10px] sm:text-[11px] font-display font-semibold text-muted-foreground uppercase tracking-wider">Rooms & Spaces</p>
                        {selectedFacility.rooms.map((room) => (
                          <div key={room.id} className="flex items-center justify-between py-1 sm:py-1.5 px-2 rounded bg-muted/50 text-[11px] sm:text-xs font-body">
                            <div className="min-w-0">
                              <span className="font-medium text-foreground truncate">{room.name}</span>
                              <span className="text-muted-foreground ml-1 sm:ml-2">· {room.floor}</span>
                            </div>
                            {room.capacity && (
                              <div className="flex items-center gap-1 text-muted-foreground shrink-0">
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

          {/* Mobile search FAB */}
          {!panelOpen && (
            <Button
              size="sm"
              className="absolute top-3 left-3 lg:hidden shadow-elevated bg-primary text-primary-foreground h-9 px-3 text-xs"
              onClick={() => setPanelOpen(true)}
            >
              <Menu className="h-3.5 w-3.5 mr-1.5" />
              Search
            </Button>
          )}
        </main>
      </div>
    </div>
  );
};

export default MapPage;