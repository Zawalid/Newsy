export async function fetchAPI<T>(url: string, options?: RequestInit): Promise<APIResult<T>> {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const result = await response.json();

    // Our API always returns either {success: true, data: ...} or {success: false, error: ...}
    return result;
  } catch (error: unknown) {
    // Handle network errors or JSON parsing errors
    const message = error instanceof Error ? error.message : 'Network error';
    return {
      success: false,
      error: { message, code: 500, type: 'NetworkError' },
    };
  }
}
