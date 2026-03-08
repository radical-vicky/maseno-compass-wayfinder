import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: string;
  active: boolean;
  starts_at: string;
  expires_at: string | null;
  created_at: string;
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: async (): Promise<Announcement[]> => {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("announcements")
        .select("*")
        .eq("active", true)
        .lte("starts_at", now)
        .order("created_at", { ascending: false });
      if (error) throw error;
      // Filter out expired ones client-side
      return (data || []).filter(
        (a) => !a.expires_at || new Date(a.expires_at) > new Date()
      );
    },
    staleTime: 2 * 60 * 1000,
  });
}
