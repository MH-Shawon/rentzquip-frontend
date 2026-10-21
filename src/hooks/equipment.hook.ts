import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createEquipment,
  getAllEquipments,
  getEquipmentById,
  updateEquipmentStatusByProvider,
} from "@/api";
import type { EquipmentQueries, IEquipmentStatus } from "@/types";

export const useCreateEquipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEquipment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["providersEquipment"] });
      queryClient.invalidateQueries({ queryKey: ["equipments-all"] });
    },
  });
};

export const useGetAllEquipments = (params: EquipmentQueries) => {
  return useQuery({
    queryKey: ["equipments-all", params],
    queryFn: () => getAllEquipments(params),
    retry: false,
  });
};

export const useGetSingleEquipmentById = (id: string) => {
  return useQuery({
    queryKey: ["equipment-single", id],
    queryFn: () => getEquipmentById(id),
    retry: false,
  });
};

export const useUpdateEquipmentStatusByProvider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      equipmentId,
      status,
    }: {
      equipmentId: string;
      status: IEquipmentStatus;
    }) => updateEquipmentStatusByProvider(equipmentId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["providersEquipment"] });
      queryClient.invalidateQueries({ queryKey: ["equipments-all"] });
    },
  });
};
