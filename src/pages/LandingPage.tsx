import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation2, Search, Building2, ArrowRight, ChevronDown, LogIn, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import campusHero from "@/assets/campus-hero.jpg";
import ThemeToggle from "@/components/ThemeToggle";
import CampusEventsSection from "@/components/CampusEventsSection";
import { useAuth } from "@/hooks/useAuth";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const features = [
    { icon: Search, title: "Smart Search", desc: "Find any building, room, or facility instantly" },
    { icon: Navigation2, title: "Step-by-Step Directions", desc: "Get walking directions between any two points" },
    { icon: MapPin, title: "Interactive Map", desc: "Explore the campus with a zoomable, clickable map" },
    { icon: Building2, title: "Building Details", desc: "View rooms, hours, and contact info for every facility" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/80 backdrop-blur-sm flex items-center justify-center">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-sm text-primary-foreground">Maseno Nav</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <div className="flex items-center gap-1">
              <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground gap-1.5" onClick={() => navigate("/profile")}>
                <User className="h-4 w-4" /> Profile
              </Button>
              <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground gap-1.5" onClick={() => signOut()}>
                <LogOut className="h-4 w-4" /> Sign Out
              </Button>
            </div>
          ) : (
            <Button size="sm" variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground gap-1.5" onClick={() => navigate("/auth")}>
              <LogIn className="h-4 w-4" /> Sign In
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={campusHero}
            alt="Aerial view of Maseno University campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-6">
              <MapPin className="h-4 w-4 text-secondary" />
              <span className="text-sm font-body text-primary-foreground/90">Campus Navigation System</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight mb-4">
              Navigate{" "}
              <span className="text-secondary">Maseno</span>
              <br />
              University
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/70 font-body max-w-xl mx-auto mb-8">
              Find lecture halls, offices, labs and more. Get step-by-step walking directions across campus.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated text-base px-8"
                onClick={() => navigate("/map")}
              >
                <Navigation2 className="h-5 w-5" />
                Open Campus Map
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8"
                onClick={() => {
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="h-6 w-6 text-primary-foreground/50" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
              Everything You Need to Navigate Campus
            </h2>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              Designed for new students, staff, and visitors to quickly find their way around Maseno University.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-primary">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "27+", label: "Campus Facilities" },
            { value: "80+", label: "Rooms & Offices" },
            { value: "10", label: "Categories" },
            { value: "24/7", label: "Always Available" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="font-display font-extrabold text-3xl md:text-4xl text-secondary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/70 font-body">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Campus Events */}
      <CampusEventsSection />

      {/* CTA Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-foreground mb-4">Ready to Explore?</h2>
          <p className="text-muted-foreground font-body mb-8">
            Open the interactive campus map and start navigating Maseno University with ease.
          </p>
          <Button
            size="lg"
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated text-base px-10"
            onClick={() => navigate("/map")}
          >
            <MapPin className="h-5 w-5" />
            Launch Navigation Map
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border bg-card">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-sm text-foreground">Maseno University Navigation</span>
          </div>
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} Maseno University Campus Navigation System
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
