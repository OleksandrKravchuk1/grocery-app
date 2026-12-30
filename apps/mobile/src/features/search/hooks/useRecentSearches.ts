import { useAuth } from "@/src/features/auth/context/AuthContext";
import {
  addRecentSearch,
  clearRecentSearches,
  getRecentSearches,
} from "@/src/features/search/services/recentSearches";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useRecentSearches() {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const queryKey = ["recent-searches", userId];
  const queryClient = useQueryClient();

  const { data: recent = [] } = useQuery({
    queryKey,
    queryFn: () => getRecentSearches(userId),
    networkMode: "always",
  });

  const addMutation = useMutation({
    mutationFn: (search: string) => addRecentSearch(userId, search),
    onSuccess: (updated) => queryClient.setQueryData(queryKey, updated),
    networkMode: "always",
  });

  const clearMutation = useMutation({
    mutationFn: () => clearRecentSearches(userId),
    onSuccess: () => queryClient.setQueryData(queryKey, []),
    networkMode: "always",
  });

  return {
    recent,
    add: (search: string) => {
      if (search) addMutation.mutate(search);
    },
    clear: () => clearMutation.mutate(),
  };
}
