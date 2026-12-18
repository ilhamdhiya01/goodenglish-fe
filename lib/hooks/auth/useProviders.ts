import { useQuery } from "@tanstack/react-query";

import { getProviders } from "@/services/auth.service";

import { authKeys } from "./queryKeys";

// Sign-in ways the backend has on (only "Masuk dengan Google" for now).
export const useProviders = () =>
  useQuery({
    queryKey: authKeys.providers(),
    queryFn: getProviders,
    select: (r) => r.data,
    staleTime: Infinity,
  }).data;
