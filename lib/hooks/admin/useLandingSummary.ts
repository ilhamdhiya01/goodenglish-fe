import { useQuery } from "@tanstack/react-query";

import { getLandingSummary } from "@/services/admin-tokens.service";

import { adminTokenKeys } from "./queryKeys";

export const useLandingSummary = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: adminTokenKeys.landing(),
    queryFn: getLandingSummary,
    select: (r) => r.data,
  });
  return { summary: data, isLoading, isError };
};
