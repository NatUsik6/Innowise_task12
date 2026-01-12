import { fetchClientApi } from "../../api/fetchClient";
import type { UserDto } from "../auth/auth.types";
import type {
  UpdateResponseDto,
  ChangePasswordDto,
  PaginatedUsersResponse,
  UserWithStatsDto,
} from "./users.types";

export const getMeProfile = (): Promise<UserDto> => 
  fetchClientApi.get<UserDto>("/me");

export const getById = (id: string | number): Promise<UserDto> => 
  fetchClientApi.get<UserDto>(`/users/${id}`);

export const getStats = (id: string | number): Promise<UserWithStatsDto> => 
  fetchClientApi.get<UserWithStatsDto>(`/users/${id}/statistic`);

export const updateMeProfile = (username: string): Promise<UpdateResponseDto> => 
  fetchClientApi.patch<UpdateResponseDto>("/me", { username });

export const changePassword = (body: ChangePasswordDto): Promise<UpdateResponseDto> => 
  fetchClientApi.patch<UpdateResponseDto>("/me/password", body);

export const getAllUsers = (page: number = 1, search: string = ""): Promise<PaginatedUsersResponse> => {
  const params: Record<string, string | number> = { page, limit: 12 };
    if (search.trim()) {
    params.search = search;
    params.searchBy = "username";
  }
  return fetchClientApi.get<PaginatedUsersResponse>(`/users`, { params });
}   
