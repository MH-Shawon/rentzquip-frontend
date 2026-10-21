import apiClient from "@/lib/apiClient";
import type { ApiResponse, EquipmentResponse } from "@/types";
import type {
  IProviderQuery,
  ProviderPayload,
  ProviderResponse,
} from "@/types/provider.type";

export const becomeProvider = (payload: ProviderPayload) => {
  const formData = new FormData();

  const data = {
    address: payload.address,
    description: payload.description,
    phoneNumber: payload.phoneNumber,
  };
  formData.append("data", JSON.stringify(data));
  formData.append("image", payload.imageUrl);
  return apiClient<ApiResponse<ProviderResponse>>("/provider/apply", {
    method: "POST",
    body: formData,
  });
};

export const getProviderProfile = () => {
  return apiClient<ApiResponse<ProviderResponse>>("/provider/me");
};

// TODO: change type of data and meta to be more specific
export const getAllProviders = async (params: IProviderQuery = {}) => {
  const query = Object.fromEntries(
    Object.entries({
      limit: params.limit,
      page: params.page,
      skip: params.skip,
      sortBy: params.sortBy,
      order: params.order ?? params.sortOrder,
      search: params.search ?? params.searchTerm,
    }).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );

  try {
    return await apiClient<ApiResponse<ProviderResponse[]>>("/provider/all", {
      query,
    });
  } catch (error) {
    if (Object.keys(query).length === 0) {
      throw error;
    }

    return await apiClient<ApiResponse<ProviderResponse[]>>("/provider/all");
  }
};

export const getProviderById = (id: string) => {
  return apiClient<ApiResponse<ProviderResponse>>(`/provider/${id}`);
};

export const updateProviderStatus = (id: string, status: string) => {
  return apiClient<ApiResponse<ProviderResponse>>(`/provider/status/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
};

export const getProvidersEquipmentByUserId = () => {
  return apiClient<ApiResponse<EquipmentResponse[]>>("/equipment/all");
};
