import { useQuery } from "@tanstack/react-query";

import { getJatahNgobrol } from "@/services/ngobrol.service";

export const ngobrolKeys = {
  jatah: ["ngobrol-jatah"] as const,
};

export const useJatahNgobrol = () => {
  const { data, isLoading } = useQuery({
    queryKey: ngobrolKeys.jatah,
    queryFn: getJatahNgobrol,
    select: (r) => r.data,
  });
  return { jatah: data, isLoading };
};
