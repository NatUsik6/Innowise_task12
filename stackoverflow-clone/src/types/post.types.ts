import type { UserDto } from "../modules/auth/auth.types";

export interface SnippetDto {
  id: string;
  code: string;
  language: string;
  user: UserDto;
  marks: MarkDto[];
  comments: CommentDto[];
}

export interface CommentDto {
  id: number;
  content: string;
  user?: UserDto;
}

export interface MarkDto {
  id: string;
  type: 'like' | 'dislike';
  user: UserDto;
}

export interface PaginationMeta {
  itemCount: number;
  totalItems: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface PaginatedSnippetsResponse {
  data: SnippetDto[];
  meta: PaginationMeta;
}

export type MarkType = 'LIKE' | 'DISLIKE';

export interface MarkSnippetDto {
  type: MarkType;
}

export interface CreateSnippetDto {
  code: string;
  language: string;
}