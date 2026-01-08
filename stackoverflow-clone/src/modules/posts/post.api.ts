import { fetchClientApi } from "../../api/fetchClient";
import type { CreateSnippetDto, MarkSnippetDto, MarkType, PaginatedSnippetsResponse, SnippetDto } from "../../types/post.types";
import type { UpdateResponseDto } from "../users/users.types";

interface WrappedResponse<T> {
  data: T;
}

export const getSnippets = async (page: number, limit: number = 15): Promise<PaginatedSnippetsResponse> => {
  const response = await fetchClientApi.get<WrappedResponse<PaginatedSnippetsResponse>>("/snippets", { 
      params: { page, limit } 
    });
  return response.data;
};

export const markSnippet = async (snippetId: string, type: MarkType): Promise<MarkSnippetDto> => {
  const response = await fetchClientApi.post<WrappedResponse<MarkSnippetDto>, { mark: string }>(
    `/snippets/${snippetId}/mark`, 
    { mark: type.toLowerCase() }
  );
  return response.data;
};

export const getOneSnippet = async (id: string): Promise<SnippetDto> => {
  const response = await fetchClientApi.get<{data: SnippetDto}>(`/snippets/${id}`);
  return response.data;
}

export const createSnippet = async (payload: CreateSnippetDto): Promise<SnippetDto> => {
  const response = await fetchClientApi.post<WrappedResponse<SnippetDto>, CreateSnippetDto>(
    "/snippets", 
    payload
  );
  return response.data;
}
export const getLanguages = async (): Promise<string[]> => {
  const response = await fetchClientApi.get<{ data: string[] }>("/snippets/languages");
  return response.data;
}

export const getMySnippets = async (userId: string, page: number, limit: number = 15): Promise<PaginatedSnippetsResponse> => {
  const response = await fetchClientApi.get<WrappedResponse<PaginatedSnippetsResponse>>("/snippets", { 
      params: { userId, page, limit } 
    });
  return response.data;
};

export const updateSnippet = async (id: string | number, payload: { code: string; language: string }): Promise<UpdateResponseDto> => {
  const response = await fetchClientApi.patch<{ data: UpdateResponseDto }>(`/snippets/${id}`, payload);
  return response.data;
};