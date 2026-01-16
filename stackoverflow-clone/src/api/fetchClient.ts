export type Primitive = string | number | boolean | undefined | null;
export type QueryParams = Record<string, Primitive | Primitive[]>;

interface ApiResponse<T> {
  data: T;
}

const API_BASE_URL = '/api';

export const fetchClient = async <T>(url: string, options: RequestInit = {}): Promise<T> => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const finalOptions: RequestInit = {
    ...options,
    headers,
    credentials: 'include' as RequestCredentials,
  };

  try {
    const res = await fetch(API_BASE_URL + url, finalOptions);

    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error (`Request error: ${res.status}. Body: ${errorBody}`);
    }

    if (res.headers.get('Content-Length') === '0' || res.status === 204) {
      return null as T; 
    }

    const result = await res.json() as ApiResponse<T>;
    return result.data;
  } catch (error) {
    console.error(`Error during fetch to ${API_BASE_URL}${url}:`, error);
    throw error;
  }
};

export const fetchClientApi = {
  get: async <T>(path: string, options?: { params?: QueryParams }): Promise<T> => {
    let finalPath = path;
    if (options?.params) {
      const query = new URLSearchParams(options.params as Record<string, string>).toString();
      finalPath = `${path}?${query}`;
    }
    return fetchClient<T>(finalPath, { method: 'GET' });
  },

  post: async <T, U = unknown>(path: string, body?: U, options: RequestInit = {}): Promise<T> => {
    return fetchClient<T>(path, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  patch: async <T, U = unknown>(path: string, body?: U, options: RequestInit = {}): Promise<T> => {
    return fetchClient<T>(path, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  delete: async <T>(path: string, options: RequestInit = {}): Promise<T> => {
    return fetchClient<T>(path, {
      ...options,
      method: 'DELETE',
    });
  },
}  