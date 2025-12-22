import { fetchClient } from "../../api/fetchClient";
import type { AuthPayload, UserDto } from "./auth.types";

interface WrappedAuthResponse {
  data: UserDto;
}

export const loginUser = async (payload: AuthPayload): Promise<UserDto> => {
  const response = await fetchClient('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return (response as WrappedAuthResponse).data;
};

export const registerUser = async (payload: AuthPayload): Promise<UserDto> => {
  const response = await fetchClient('/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return (response as WrappedAuthResponse).data;
}

export const getAuthUser = async (): Promise<UserDto> => {
  const response = await fetchClient ('/auth', {
    method: 'GET'
  });

  return (response as WrappedAuthResponse).data;
}

export const logoutUser = async (): Promise<void> => {
  await fetchClient('/auth/logout', {
    method: 'POST'
  });
};