import { API_BASE_URL } from '../constants/config';
import { ApiFailure, ApiSuccess } from '../types/auth';

const candidateClientHeader = {
  'X-GTS-Client': 'candidate-app',
} as const;

type RequestJsonOptions = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: HeadersInit;
};

function toApiUrl(path: string) {
  return API_BASE_URL ? `${API_BASE_URL}${path}` : path;
}

function mergeHeaders(options: RequestJsonOptions): HeadersInit {
  const hasBody = options.body !== undefined;
  const baseHeaders: HeadersInit = hasBody
    ? {
        ...candidateClientHeader,
        'Content-Type': 'application/json',
      }
    : candidateClientHeader;

  if (!options.headers) {
    return baseHeaders;
  }

  return {
    ...baseHeaders,
    ...options.headers,
  };
}

export async function requestApiJson<T>(path: string, options: RequestJsonOptions) {
  const response = await fetch(toApiUrl(path), {
    method: options.method,
    credentials: 'include',
    headers: mergeHeaders(options),
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const payload = (await response.json().catch(() => null)) as ApiSuccess<T> | ApiFailure | null;

  return {
    response,
    payload,
  };
}

export function getApiErrorMessage(payload: ApiFailure | null, fallback: string) {
  if (!payload?.error) {
    return fallback;
  }

  return payload.error;
}