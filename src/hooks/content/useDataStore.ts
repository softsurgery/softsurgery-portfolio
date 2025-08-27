import React from "react";
import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const useDataStore = <T = any[]>(name: string, enabled?: boolean) => {
  const {
    data: dataStoreResp,
    isFetching: isFetchDataStorePending,
    refetch: refetchDataStore,
  } = useQuery({
    queryKey: ["data-store", name],
    queryFn: () => api.dataStore.findByName(name),
    enabled: enabled && !!name,
    refetchOnWindowFocus: false,
  });

  const dataStore = React.useMemo<T>(() => {
    if (!dataStoreResp) return [] as unknown as T;

    const rawData = dataStoreResp.data;

    if (typeof rawData === "string") {
      try {
        return JSON.parse(rawData) as T;
      } catch (err) {
        console.error("Failed to parse dataStore JSON:", err);
        return [] as unknown as T;
      }
    }

    return rawData as T;
  }, [dataStoreResp]);

  return {
    dataStore,
    isFetchDataStorePending,
    refetchDataStore,
  };
};
