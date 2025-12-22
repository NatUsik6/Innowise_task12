import { fetchClientApi } from "../../api/fetchClient";
import type { MarkSnippetDto, MarkType, PaginatedSnippetsResponse } from "../../types/post.types";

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
  const response = await fetchClientApi.post<WrappedResponse<MarkSnippetDto>, { type: string }>(
    `/snippets/${snippetId}/mark`, 
    { mark: type.toLowerCase() }
  );
  return response.data;
};