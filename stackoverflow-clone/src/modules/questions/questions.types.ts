import type { PaginationMeta } from "../../types/post.types";
import type { UserDto } from "../auth/auth.types";

export interface ApiResponse<T> {
  data: T;
}

export interface QuestionDto {
  id: number;
  title: string;
  description: string;
  attachedCode?: string;
  userId: number;
  user: UserDto;
  answersCount: number;
  marksCount: number;
  createdAt: string;
}

export interface CreateQuestionDto {
  title: string;
  description: string;
  attachedCode?: string;
}

export interface PaginatedQuestionsResponse {
  data: QuestionDto[];
  meta: PaginationMeta;
}