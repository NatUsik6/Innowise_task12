import { fetchClientApi } from "../../api/fetchClient";
import type { UserDto } from "../auth/auth.types";
import type {
  UpdateResponseDto,
  ChangePasswordDto,
  PaginatedUsersResponse,
  ApiResponse,
  UserWithStatsDto,
} from "./users.types";

export const usersApi = {
  getMeProfile: () => fetchClientApi.get<ApiResponse<UserDto>>("/me"),
  getById: (id: string | number) =>
    fetchClientApi.get<ApiResponse<UserDto>>(`/users/${id}`),
  getStats: (id: string | number) =>
    fetchClientApi.get<ApiResponse<UserWithStatsDto>>(`/users/${id}/statistic`),
  updateMeProfile: (username: string) =>
    fetchClientApi.patch<ApiResponse<UpdateResponseDto>>("/me", { username }),
  changePassword: (body: ChangePasswordDto) =>
    fetchClientApi.patch<ApiResponse<UpdateResponseDto>>("/me/password", body),
  getAllUsers: (page: number = 1, search: string = "") => {
    const params: Record<string, string | number> = { page, limit: 12 };
    if (search.trim()) {
      params.search = search;
      params.searchBy = "username";
    }
    return fetchClientApi.get<PaginatedUsersResponse>(`/users`, { params });
  },
};
