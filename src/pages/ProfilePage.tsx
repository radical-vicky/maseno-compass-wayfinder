import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Camera, Loader2, MapPin, Heart, Save, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { useFacilities } from "@/hooks/useFacilities";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ThemeToggle from "@/components/ThemeToggle";

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { favorites } = useFavorites();
  const { data: facilities = [] } = useFacilities();
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("display_name, avatar_url")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setDisplayName(data.display_name || "");
          setAvatarUrl(data.avatar_url || "");
        }
        setLoadingProfile(false);
      });
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName, avatar_url: avatarUrl })
      .eq("user_id", user.id);
    if (error) {
      toast.error("Failed to update profile");
    } else {
      toast.success("Profile updated!");
    }
    setSaving(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be less than 2MB");
      return;
    }
    setUploading(true);
    const ext = file.name.split(".").pop();
    const filePath = `${user.id}/avatar.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true });
    if (uploadError) {
      toast.error("Upload failed: " + uploadError.message);
      setUploading(false);
      return;
    }
    const { data: { publicUrl } } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);
    const url = publicUrl + "?t=" + Date.now();
    setAvatarUrl(url);
    await supabase.from("profiles").update({ avatar_url: url }).eq("user_id", user.id);
    toast.success("Avatar updated!");
    setUploading(false);
  };

  const favoriteFacilities = facilities.filter((f) =>
    favorites.some((fav) => fav === f.id)
  );

  const initials = displayName
    ? displayName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || "U";

  if (authLoading || loadingProfile) {
    return (
      <div className="flex items-center justify-center h-[100dvh] bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="flex items-center justify-between px-3 sm:px-4 h-12 sm:h-14 border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="font-display font-bold text-sm text-foreground">My Profile</h1>
        </div>
        <ThemeToggle />
      </header>

      <div className="max-w-lg mx-auto p-4 sm:p-6 space-y-6 sm:space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-card">
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <Avatar className="h-12 w-12 sm:h-16 sm:w-16 shrink-0">
              <AvatarImage src={avatarUrl} />
              <AvatarFallback className="bg-primary text-primary-foreground font-display font-bold text-base sm:text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-base sm:text-lg text-foreground truncate">{displayName || "User"}</h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-body truncate">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div>
              <label className="text-[11px] sm:text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-1 sm:mb-1.5 block">Display Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your name" className="pl-10 h-10 sm:h-11 font-body text-sm" />
              </div>
            </div>
            <div>
              <label className="text-[11px] sm:text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-1 sm:mb-1.5 block">Avatar</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
              />
              <Button
                type="button"
                variant="outline"
                className="w-full h-10 sm:h-11 gap-2 text-sm font-body"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {uploading ? "Uploading..." : "Upload Photo"}
              </Button>
            </div>
            <Button onClick={handleSave} className="w-full h-10 sm:h-11 gap-2 text-sm" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Changes
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-card">
          <h3 className="font-display font-bold text-sm sm:text-base text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Heart className="h-4 w-4 text-destructive" />
            Saved Favorites ({favoriteFacilities.length})
          </h3>
          {favoriteFacilities.length === 0 ? (
            <p className="text-xs sm:text-sm text-muted-foreground font-body">No favorites yet. Open the map and heart a building to save it here.</p>
          ) : (
            <div className="space-y-2">
              {favoriteFacilities.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center gap-3 p-2.5 sm:p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => navigate("/map")}
                >
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-display font-semibold text-foreground truncate">{f.name}</p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground font-body truncate">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <div className="text-center pb-4">
          <Button variant="outline" size="sm" className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10 text-xs sm:text-sm" onClick={() => { signOut(); navigate("/"); }}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;