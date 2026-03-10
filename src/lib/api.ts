import type { ApiResponse } from '@/types/api';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || '';

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  return response.json();
}

export async function fetchSectionData<T>(section: string): Promise<T | null> {
  const response = await fetchApi<T>(`/api/data/${section}`);
  if (response.success) {
    return response.data;
  }
  return null;
}
