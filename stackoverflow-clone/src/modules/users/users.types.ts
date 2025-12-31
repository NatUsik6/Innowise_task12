import type { PaginationMeta } from "../../types/post.types";
import type { UserDto } from "../auth/auth.types";

export interface ApiResponse<T> {
  data: T;
}

export interface UserStatisticDto {
  rating: number;
  snippetsCount: number;
  commentsCount: number;
  likesCount: number;
  dislikesCount: number;
  questionsCount: number;
  correctAnswersCount: number;
  regularAnswersCount: number;
}

export interface UserWithStatsDto extends UserDto {
  statistic: UserStatisticDto;
}

export interface UpdateResponseDto {
  affected: number;
}

export interface ChangePasswordDto {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PaginatedUsersResponse {
  data: {
    data: UserDto[];
    meta: PaginationMeta;
  }
}