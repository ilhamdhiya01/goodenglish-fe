import { useQuery } from "@tanstack/react-query";

import { getTrialSummary } from "@/services/auth.service";

import { authKeys } from "./queryKeys";

/** What was studied during the free trial, for the receipt on /coba. */
export const useTrialSummary = (enabled: boolean) => {
  const { data, isLoading } = useQuery({
    queryKey: authKeys.trial(),
    queryFn: getTrialSummary,
    select: (r) => r.data,
    enabled,
  });
  return { summary: data, isLoading };
};
