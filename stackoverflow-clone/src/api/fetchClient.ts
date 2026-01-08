export type Primitive = string | number | boolean | undefined | null;
export type QueryParams = Record<string, Primitive | Primitive[]>;

const API_BASE_URL = '/api';

export const fetchClient = async (url: string, options: RequestInit = {}) => {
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
      return null; 
    }

    const data = await res.json();
    return data;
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
    const data = await fetchClient(finalPath, { method: 'GET' });

    return data as T;
  },

  post: async <T, U = unknown>(path: string, body?: U, options: RequestInit = {}): Promise<T> => {
    const data = await fetchClient(path, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
    
    return data as T;
  },

  patch: async <T, U = unknown>(path: string, body?: U, options: RequestInit = {}): Promise<T> => {
    const data = await fetchClient(path, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
    return data as T;
  },

  delete: async <T>(path: string, options: RequestInit = {}): Promise<T> => {
    const data = await fetchClient(path, {
      ...options,
      method: 'DELETE',
    });
    return data as T;
  },
}  