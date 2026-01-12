import { fetchClientApi, type QueryParams } from "../../api/fetchClient";
import type { CreateQuestionDto, PaginatedQuestionsResponse, QuestionDto } from "./questions.types";

export const getQuestions = async (page: number = 1, limit: number = 15, search: string = ""): Promise<PaginatedQuestionsResponse> => { 
  const params: QueryParams = { 
    page, 
    limit,
    sortBy: 'id:DESC'
  };
  if (search.trim()) {
    params.search = search;
    params.searchBy = "title"; 
  }
  return fetchClientApi.get<PaginatedQuestionsResponse>("/questions", { params });
};
export const getOneQuestion = (id: string | number): Promise<QuestionDto> => 
  fetchClientApi.get<QuestionDto>(`/questions/${id}`);
export const createQuestion = (body: CreateQuestionDto): Promise<QuestionDto> => 
  fetchClientApi.post<QuestionDto, CreateQuestionDto>("/questions", body);
export const updateQuestion = (id: string | number, body: Partial<CreateQuestionDto>): Promise<QuestionDto> => 
  fetchClientApi.patch<QuestionDto, Partial<CreateQuestionDto>>(`/questions/${id}`, body);
export const deleteQuestion = (id: string | number): Promise<{ affected: number }> => 
  fetchClientApi.delete<{ affected: number }>(`/questions/${id}`);