import { ApiError } from './ApiError'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5001'

type QueryValue = string | number | undefined

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  body?: unknown
  searchParams?: Record<string, QueryValue>
  signal?: AbortSignal
}

function buildUrl(path: string, searchParams?: Record<string, QueryValue>): string {
  const url = new URL(path, API_BASE_URL)

  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value))
    }
  }

  return url.toString()
}

/**
 * Thin `fetch` wrapper that normalises the backend's error envelope into
 * `ApiError`. Every request accepts the `AbortSignal` TanStack Query provides so
 * superseded queries stop in flight.
 */
export async function apiRequest<TResponse>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const { method = 'GET', body, searchParams, signal } = options
  const hasBody = body !== undefined

  const response = await fetch(buildUrl(path, searchParams), {
    method,
    signal,
    headers: hasBody ? { 'Content-Type': 'application/json' } : undefined,
    body: hasBody ? JSON.stringify(body) : undefined,
  })

  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      typeof payload?.message === 'string'
        ? payload.message
        : `Request failed with status ${response.status}`

    throw new ApiError(response.status, message, payload?.details)
  }

  return payload as TResponse
}
