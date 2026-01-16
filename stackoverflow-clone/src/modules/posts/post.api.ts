import { fetchClientApi } from "../../api/fetchClient";
import type { CreateSnippetDto, MarkSnippetDto, MarkType, PaginatedSnippetsResponse, SnippetDto } from "../../types/post.types";
import type { UpdateResponseDto } from "../users/users.types";

export const getSnippets = async (page: number, limit: number = 15): Promise<PaginatedSnippetsResponse> => {
  return fetchClientApi.get<PaginatedSnippetsResponse>("/snippets", { 
    params: { page, limit } 
  });
};

export const markSnippet = async (snippetId: string, type: MarkType): Promise<MarkSnippetDto> => {
  return fetchClientApi.post<MarkSnippetDto, { mark: string }>(
    `/snippets/${snippetId}/mark`, 
    { mark: type.toLowerCase() }
  );
};

export const getOneSnippet = async (id: string): Promise<SnippetDto> => {
  return fetchClientApi.get<SnippetDto>(`/snippets/${id}`);
}

export const createSnippet = async (payload: CreateSnippetDto): Promise<SnippetDto> => {
  return fetchClientApi.post<SnippetDto, CreateSnippetDto>(
    "/snippets", 
    payload
  );
}
export const getLanguages = async (): Promise<string[]> => {
  return fetchClientApi.get<string[]>("/snippets/languages");
}

export const getMySnippets = async (userId: string, page: number, limit: number = 15): Promise<PaginatedSnippetsResponse> => {
  return fetchClientApi.get<PaginatedSnippetsResponse>("/snippets", { 
    params: { userId, page, limit } 
  });
};

export const updateSnippet = async (id: string | number, payload: { code: string; language: string }): Promise<UpdateResponseDto> => {
  return fetchClientApi.patch<UpdateResponseDto>(`/snippets/${id}`, payload);
};