import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, Calendar, Megaphone, Loader2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { format } from "date-fns";
import ThemeToggle from "@/components/ThemeToggle";

interface EventForm {
  id?: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  category: string;
}

interface AnnouncementForm {
  id?: string;
  title: string;
  message: string;
  type: string;
  active: boolean;
}

const emptyEvent: EventForm = { title: "", description: "", event_date: "", location: "", category: "general" };
const emptyAnnouncement: AnnouncementForm = { title: "", message: "", type: "info", active: true };

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, isLoading: roleLoading } = useIsAdmin();

  const [events, setEvents] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [editingEvent, setEditingEvent] = useState<EventForm | null>(null);
  const [editingAnnouncement, setEditingAnnouncement] = useState<AnnouncementForm | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
    if (!authLoading && !roleLoading && user && !isAdmin) {
      toast.error("You don't have admin access");
      navigate("/");
    }
  }, [user, authLoading, isAdmin, roleLoading, navigate]);

  useEffect(() => {
    if (!isAdmin) return;
    loadData();
  }, [isAdmin]);

  const loadData = async () => {
    setLoadingData(true);
    const [evRes, anRes] = await Promise.all([
      supabase.from("campus_events").select("*").order("event_date", { ascending: true }),
      supabase.from("announcements").select("*").order("created_at", { ascending: false }),
    ]);
    setEvents(evRes.data || []);
    setAnnouncements(anRes.data || []);
    setLoadingData(false);
  };

  const handleSaveEvent = async () => {
    if (!editingEvent) return;
    setSaving(true);
    const payload = {
      title: editingEvent.title,
      description: editingEvent.description,
      event_date: editingEvent.event_date,
      location: editingEvent.location || null,
      category: editingEvent.category,
    };

    if (editingEvent.id) {
      const { error } = await supabase.from("campus_events").update(payload).eq("id", editingEvent.id);
      if (error) toast.error(error.message); else toast.success("Event updated");
    } else {
      const { error } = await supabase.from("campus_events").insert(payload);
      if (error) toast.error(error.message); else toast.success("Event created");
    }
    setSaving(false);
    setEditingEvent(null);
    loadData();
  };

  const handleDeleteEvent = async (id: string) => {
    const { error } = await supabase.from("campus_events").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Event deleted"); loadData(); }
  };

  const handleSaveAnnouncement = async () => {
    if (!editingAnnouncement) return;
    setSaving(true);
    const payload = {
      title: editingAnnouncement.title,
      message: editingAnnouncement.message,
      type: editingAnnouncement.type,
      active: editingAnnouncement.active,
    };

    if (editingAnnouncement.id) {
      const { error } = await supabase.from("announcements").update(payload).eq("id", editingAnnouncement.id);
      if (error) toast.error(error.message); else toast.success("Announcement updated");
    } else {
      const { error } = await supabase.from("announcements").insert(payload);
      if (error) toast.error(error.message); else toast.success("Announcement created");
    }
    setSaving(false);
    setEditingAnnouncement(null);
    loadData();
  };

  const handleDeleteAnnouncement = async (id: string) => {
    const { error } = await supabase.from("announcements").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Announcement deleted"); loadData(); }
  };

  if (authLoading || roleLoading || (!isAdmin && user)) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-4 h-14 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="font-display font-bold text-sm text-foreground">Admin Dashboard</h1>
        </div>
        <ThemeToggle />
      </header>

      <div className="max-w-4xl mx-auto p-6">
        <Tabs defaultValue="events">
          <TabsList className="mb-6">
            <TabsTrigger value="events" className="gap-2"><Calendar className="h-3.5 w-3.5" /> Events</TabsTrigger>
            <TabsTrigger value="announcements" className="gap-2"><Megaphone className="h-3.5 w-3.5" /> Announcements</TabsTrigger>
          </TabsList>

          {/* Events Tab */}
          <TabsContent value="events">
            {editingEvent ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-foreground">{editingEvent.id ? "Edit Event" : "New Event"}</h3>
                  <Button size="sm" variant="ghost" onClick={() => setEditingEvent(null)}><X className="h-4 w-4" /></Button>
                </div>
                <Input placeholder="Event title" value={editingEvent.title} onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })} className="h-11 font-body" />
                <Textarea placeholder="Description" value={editingEvent.description} onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })} className="font-body" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input type="datetime-local" value={editingEvent.event_date} onChange={(e) => setEditingEvent({ ...editingEvent, event_date: e.target.value })} className="h-11 font-body" />
                  <Input placeholder="Location" value={editingEvent.location} onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })} className="h-11 font-body" />
                </div>
                <Select value={editingEvent.category} onValueChange={(v) => setEditingEvent({ ...editingEvent, category: v })}>
                  <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["general", "academic", "sports", "career", "culture"].map((c) => (
                      <SelectItem key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={handleSaveEvent} className="gap-2" disabled={saving || !editingEvent.title || !editingEvent.event_date}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {editingEvent.id ? "Update Event" : "Create Event"}
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-foreground">Campus Events ({events.length})</h3>
                  <Button size="sm" className="gap-2" onClick={() => setEditingEvent({ ...emptyEvent })}>
                    <Plus className="h-3.5 w-3.5" /> Add Event
                  </Button>
                </div>
                {loadingData ? (
                  <div className="text-center py-8"><Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" /></div>
                ) : events.length === 0 ? (
                  <p className="text-sm text-muted-foreground font-body text-center py-8">No events yet.</p>
                ) : (
                  <div className="space-y-3">
                    {events.map((ev) => (
                      <div key={ev.id} className="bg-card border border-border rounded-lg p-4 flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display font-semibold text-sm text-foreground">{ev.title}</h4>
                          <p className="text-xs text-muted-foreground font-body mt-0.5 line-clamp-1">{ev.description}</p>
                          <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground font-body">
                            <span>{format(new Date(ev.event_date), "MMM d, yyyy h:mm a")}</span>
                            {ev.location && <span>· {ev.location}</span>}
                            <span className="px-1.5 py-0.5 rounded bg-muted text-[10px] uppercase font-display font-semibold">{ev.category}</span>
                          </div>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingEvent({
                            id: ev.id, title: ev.title, description: ev.description,
                            event_date: new Date(ev.event_date).toISOString().slice(0, 16),
                            location: ev.location || "", category: ev.category,
                          })}>
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive" onClick={() => handleDeleteEvent(ev.id)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            {editingAnnouncement ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-foreground">{editingAnnouncement.id ? "Edit Announcement" : "New Announcement"}</h3>
                  <Button size="sm" variant="ghost" onClick={() => setEditingAnnouncement(null)}><X className="h-4 w-4" /></Button>
                </div>
                <Input placeholder="Title" value={editingAnnouncement.title} onChange={(e) => setEditingAnnouncement({ ...editingAnnouncement, title: e.target.value })} className="h-11 font-body" />
                <Textarea placeholder="Message" value={editingAnnouncement.message} onChange={(e) => setEditingAnnouncement({ ...editingAnnouncement, message: e.target.value })} className="font-body" />
                <div className="flex items-center gap-4">
                  <Select value={editingAnnouncement.type} onValueChange={(v) => setEditingAnnouncement({ ...editingAnnouncement, type: v })}>
                    <SelectTrigger className="h-11 w-40"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["info", "warning", "urgent"].map((t) => (
                        <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Switch checked={editingAnnouncement.active} onCheckedChange={(v) => setEditingAnnouncement({ ...editingAnnouncement, active: v })} />
                    <span className="text-xs font-body text-muted-foreground">Active</span>
                  </div>
                </div>
                <Button onClick={handleSaveAnnouncement} className="gap-2" disabled={saving || !editingAnnouncement.title}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {editingAnnouncement.id ? "Update" : "Create"}
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-foreground">Announcements ({announcements.length})</h3>
                  <Button size="sm" className="gap-2" onClick={() => setEditingAnnouncement({ ...emptyAnnouncement })}>
                    <Plus className="h-3.5 w-3.5" /> Add Announcement
                  </Button>
                </div>
                {loadingData ? (
                  <div className="text-center py-8"><Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" /></div>
                ) : announcements.length === 0 ? (
                  <p className="text-sm text-muted-foreground font-body text-center py-8">No announcements yet.</p>
                ) : (
                  <div className="space-y-3">
                    {announcements.map((a) => (
                      <div key={a.id} className="bg-card border border-border rounded-lg p-4 flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-display font-semibold text-sm text-foreground">{a.title}</h4>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-display font-semibold ${
                              a.type === "warning" ? "bg-secondary/20 text-secondary-foreground" :
                              a.type === "urgent" ? "bg-destructive/20 text-destructive" :
                              "bg-primary/20 text-primary"
                            }`}>{a.type}</span>
                            {!a.active && <span className="px-1.5 py-0.5 rounded bg-muted text-[10px] text-muted-foreground font-display">Inactive</span>}
                          </div>
                          <p className="text-xs text-muted-foreground font-body line-clamp-2">{a.message}</p>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingAnnouncement({
                            id: a.id, title: a.title, message: a.message, type: a.type, active: a.active,
                          })}>
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive" onClick={() => handleDeleteAnnouncement(a.id)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
