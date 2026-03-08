import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string | null;
  category: string;
}

export function useCampusEvents() {
  return useQuery({
    queryKey: ["campus-events"],
    queryFn: async (): Promise<CampusEvent[]> => {
      const { data, error } = await supabase
        .from("campus_events")
        .select("*")
        .gte("event_date", new Date().toISOString())
        .order("event_date", { ascending: true })
        .limit(6);
      if (error) throw error;
      return data || [];
    },
    staleTime: 10 * 60 * 1000,
  });
}
