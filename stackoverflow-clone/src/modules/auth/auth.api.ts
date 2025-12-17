import { fetchClient } from "../../api/fetchClient";

export interface AuthPayload {
  username: string;
  password: string;
}

export interface UserDto {
  id: string;
  username: string;
}

export const loginUser = async (payload: AuthPayload): Promise<UserDto> => {
  const data = await fetchClient('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return data as UserDto;
};

export const registerUser = async (payload: AuthPayload): Promise<UserDto> => {
  const data = await fetchClient('/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return data as UserDto;
}

export const getAuthUser = async (): Promise<UserDto> => {
  const data = await fetchClient ('/auth', {
    method: 'GET'
  });

  return data as UserDto;
}

export const logoutUser = async (): Promise<void> => {
  await fetchClient('/auth/logout', {
    method: 'POST'
  });
};