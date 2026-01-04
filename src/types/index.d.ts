// API response interfaces
interface APIError {
  success: false;
  error: {
    message: string;
    code: number;
    type?: string;
    details?: Record<string, unknown>;
  };
}

interface APISuccess<T> {
  success: true;
  data?: T;
}

type APIResult<T> = APISuccess<T> | APIError;
