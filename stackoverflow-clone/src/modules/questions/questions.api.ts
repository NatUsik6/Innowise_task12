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

export const getOneQuestion = async (id: string | number): Promise<QuestionDto> => {
  return fetchClientApi.get<QuestionDto>(`/questions/${id}`);
};

export const createQuestion = async (body: CreateQuestionDto): Promise<QuestionDto> => {
  return fetchClientApi.post<QuestionDto, CreateQuestionDto>("/questions", body);
};

export const updateQuestion = async (id: string | number, body: Partial<CreateQuestionDto>): Promise<QuestionDto> => {
  return fetchClientApi.patch<QuestionDto, Partial<CreateQuestionDto>>(`/questions/${id}`, body);
};

export const deleteQuestion = async (id: string | number): Promise<{ affected: number }> => {
  return fetchClientApi.delete<{ affected: number }>(`/questions/${id}`);
};