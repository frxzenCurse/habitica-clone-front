import type { ApiError } from "../api";

export function isApiError(
  error: unknown
): error is ApiError {
  return typeof error === 'object' && error != null && 'status' in error;
}

export function isErrorWithMessage(
  error: unknown
): error is { message: string } {
  return (
    typeof error === 'object' &&
    error != null &&
    'message' in error &&
    typeof (error as any).message === 'string'
  );
}

// Главная функция для извлечения текста ошибки в компонентах
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.message) {
      return error.message;
    }
  } 
  
  if (isErrorWithMessage(error)) {
    return error.message;
  }

  return 'Произошла неизвестная ошибка';
}