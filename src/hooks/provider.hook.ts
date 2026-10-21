import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { getAllEquipments } from "@/api";
import {
  becomeProvider,
  getAllProviders,
  getProviderById,
  getProviderProfile,
  getProvidersEquipmentByUserId,
  updateProviderStatus,
} from "@/api/provider.api";
import type { IProviderQuery } from "@/types";

export const useBecomeProvider = () => {
  return useMutation({
    mutationFn: becomeProvider,
  });
};

export const useGetProviderProfile = () => {
  return useQuery({
    queryFn: getProviderProfile,
    queryKey: ["providerProfile"],
    retry: false,
  });
};

export const useGetAllProviders = (params: IProviderQuery) => {
  return useQuery({
    queryKey: ["allProviders", params],
    queryFn: () => getAllProviders(params),
    retry: false,
  });
};

export const useSuspenseGetAllProviders = (params: IProviderQuery) => {
  return useSuspenseQuery({
    queryKey: ["allProviders", params],
    queryFn: () => getAllProviders(params),
    retry: false,
  });
};

export const useGetProviderById = (id: string) => {
  return useQuery({
    queryFn: () => getProviderById(id),
    queryKey: ["provider", id],
    retry: false,
  });
};

export const useUpdateProviderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateProviderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allProviders"] });
      queryClient.invalidateQueries({ queryKey: ["provider"] });
    },
  });
};

export const useGetProvidersEquipmentByUserId = () => {
  return useQuery({
    queryKey: ["providersEquipment"],
    queryFn: async () => {
      try {
        return await getProvidersEquipmentByUserId();
      } catch (error) {
        const providerProfile = await getProviderProfile();
        const providerId = providerProfile?.data?.id;

        if (!providerId) {
          throw error;
        }

        const allEquipmentResponse = await getAllEquipments({
          page: 1,
          limit: 1000,
        });

        const filteredData = (allEquipmentResponse?.data ?? []).filter(
          (equipment) =>
            equipment.providerId === providerId ||
            equipment.provider?.id === providerId,
        );

        return {
          ...allEquipmentResponse,
          data: filteredData,
          meta: {
            ...allEquipmentResponse.meta,
            total: filteredData.length,
            totalPages: Math.max(1, Math.ceil(filteredData.length / 1000)),
          },
        };
      }
    },
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
};
