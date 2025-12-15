import { fetchClient } from "../../api/fetchClient";

export interface AuthPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterResponse {
  userId: string; 
  username: string;
}

export const loginUser = async (payload: AuthPayload): Promise<LoginResponse> => {
  const data = await fetchClient('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return data as LoginResponse;
};

export const registerUser = async (payload: AuthPayload): Promise<RegisterResponse | null> => {
  const data = await fetchClient('auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return data as RegisterResponse | null;
}