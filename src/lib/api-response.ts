import { NextResponse } from 'next/server';
import type { ApiSuccessResponse, ApiErrorResponse } from '@/types/api';

export function apiSuccess<T>(data: T, section?: string): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json({
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      ...(section && { section }),
    },
  });
}

export function apiError(
  code: string,
  message: string,
  status: number = 400,
  details?: Record<string, string[]>
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        ...(details && { details }),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    },
    { status }
  );
}

export const ApiErrors = {
  notFound: (resource: string) => apiError('NOT_FOUND', `${resource} not found`, 404),
  badRequest: (message: string, details?: Record<string, string[]>) =>
    apiError('BAD_REQUEST', message, 400, details),
  rateLimited: () => apiError('RATE_LIMITED', 'Too many requests. Please try again later.', 429),
  serverError: (message = 'An unexpected error occurred') =>
    apiError('SERVER_ERROR', message, 500),
};
