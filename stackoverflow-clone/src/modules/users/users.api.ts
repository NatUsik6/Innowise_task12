import { fetchClientApi } from "../../api/fetchClient";
import type { UserDto } from "../auth/auth.types";
import type {
  UpdateResponseDto,
  ChangePasswordDto,
  PaginatedUsersResponse,
  UserWithStatsDto,
} from "./users.types";

export const getMeProfile = async (): Promise<UserDto> => {
  return fetchClientApi.get<UserDto>("/me");
};

export const getById = async (id: string | number): Promise<UserDto> => {
  return fetchClientApi.get<UserDto>(`/users/${id}`);
};

export const getStats = async (id: string | number): Promise<UserWithStatsDto> => {
  return fetchClientApi.get<UserWithStatsDto>(`/users/${id}/statistic`);
};

export const updateMeProfile = async (username: string): Promise<UpdateResponseDto> => {
  return fetchClientApi.patch<UpdateResponseDto>("/me", { username });
};

export const changePassword = async (body: ChangePasswordDto): Promise<UpdateResponseDto> => {
  return fetchClientApi.patch<UpdateResponseDto>("/me/password", body);
};

export const getAllUsers = async (page: number = 1, search: string = ""): Promise<PaginatedUsersResponse> => {
  const params: Record<string, string | number> = { page, limit: 12 };

  if (search.trim()) {
    params.search = search;
    params.searchBy = "username";
  }

  return fetchClientApi.get<PaginatedUsersResponse>(`/users`, { params });
};