import { fetchClientApi, type QueryParams } from "../../api/fetchClient";
import type { ApiResponse, CreateQuestionDto, PaginatedQuestionsResponse, QuestionDto } from "./questions.types";

export const questionsApi = {
  getQuestions: (page: number = 1, limit: number = 15, search: string = "") => {
    const params: QueryParams = { 
      page, 
      limit,
      sortBy: 'id:DESC'
    };
    if (search.trim()) {
      params.search = search;
      params.searchBy = "title"; 
    }
    return fetchClientApi.get<ApiResponse<PaginatedQuestionsResponse>>("/questions", { params });
  },
  getOneQuestion: (id: string | number) => fetchClientApi.get<ApiResponse<QuestionDto>>(`/questions/${id}`),
  createQuestion: (body: CreateQuestionDto) => fetchClientApi.post<ApiResponse<QuestionDto>, CreateQuestionDto>("/questions", body),
  updateQuestion: (id: string | number, body: Partial<CreateQuestionDto>) => fetchClientApi.patch<ApiResponse<QuestionDto>, Partial<CreateQuestionDto>>(`/questions/${id}`, body),
  deleteQuestion: (id: string | number) => fetchClientApi.delete<ApiResponse<{ affected: number }>>(`/questions/${id}`),
};