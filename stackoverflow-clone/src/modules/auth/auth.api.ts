import { fetchClient } from "../../api/fetchClient";
import type { AuthPayload, UserDto } from "./auth.types";

export const loginUser = async (payload: AuthPayload): Promise<UserDto> => {
  return fetchClient<UserDto>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const registerUser = async (payload: AuthPayload): Promise<UserDto> => {
  return fetchClient<UserDto>('/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const getAuthUser = async (): Promise<UserDto> => {
  return fetchClient<UserDto>('/auth', {
    method: 'GET'
  });
};

export const logoutUser = async (): Promise<void> => {
  await fetchClient('/auth/logout', {
    method: 'POST'
  });
};