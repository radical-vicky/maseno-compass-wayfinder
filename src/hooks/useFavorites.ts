import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export function useFavorites() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: favorites = [], ...query } = useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("favorites")
        .select("facility_id")
        .eq("user_id", user.id);
      if (error) throw error;
      return data.map((f) => f.facility_id);
    },
    enabled: !!user,
  });

  const toggleFavorite = useMutation({
    mutationFn: async (facilityId: string) => {
      if (!user) throw new Error("Not authenticated");
      const isFav = favorites.includes(facilityId);
      if (isFav) {
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("facility_id", facilityId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("favorites")
          .insert({ user_id: user.id, facility_id: facilityId });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites", user?.id] });
    },
  });

  return {
    favorites,
    isFavorite: (id: string) => favorites.includes(id),
    toggleFavorite: toggleFavorite.mutate,
    isToggling: toggleFavorite.isPending,
    ...query,
  };
}
