const API_BASE_URL = 'https://codelang.vercel.app/api';

export const fetchClient = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const finalOptions: RequestInit = {
    ...options,
    headers,
  };

  try {
    const res = await fetch(API_BASE_URL + url, finalOptions);

    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error (`Request error: ${res.status}. Body: ${errorBody}`);
    }

    if (res.headers.get('Content-Length') === '0' || res.status === 204) {
      return null; 
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Error during fetch to ${API_BASE_URL}${url}:`, error);
    throw error;
  }
};