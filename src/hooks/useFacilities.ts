import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Facility, Room, FacilityCategory } from "@/types/campus";

export function useFacilities() {
  return useQuery({
    queryKey: ["facilities"],
    queryFn: async (): Promise<Facility[]> => {
      const { data: facilitiesData, error: fError } = await supabase
        .from("facilities")
        .select("*");

      if (fError) throw fError;

      const { data: roomsData, error: rError } = await supabase
        .from("rooms")
        .select("*");

      if (rError) throw rError;

      const roomsByFacility = (roomsData || []).reduce<Record<string, Room[]>>((acc, r) => {
        if (!acc[r.facility_id]) acc[r.facility_id] = [];
        acc[r.facility_id].push({
          id: r.id,
          name: r.name,
          floor: r.floor,
          type: r.type as Room["type"],
          capacity: r.capacity ?? undefined,
        });
        return acc;
      }, {});

      return (facilitiesData || []).map((f) => ({
        id: f.id,
        name: f.name,
        category: f.category as FacilityCategory,
        description: f.description,
        x: Number(f.x),
        y: Number(f.y),
        width: Number(f.width),
        height: Number(f.height),
        operatingHours: f.operating_hours ?? undefined,
        contactInfo: f.contact_info ?? undefined,
        imageUrl: (f as any).image_url ?? undefined,
        rooms: roomsByFacility[f.id],
      }));
    },
    staleTime: 5 * 60 * 1000,
  });
}
