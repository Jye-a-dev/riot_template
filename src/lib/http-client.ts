import { env } from '@/config/env'
import type { ApiErrorPayload } from '@/types/api'

export class ApiError extends Error {
  readonly status: number
  readonly code?: string
  readonly details?: Record<string, unknown>

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.message)
    this.name = 'ApiError'
    this.status = status
    this.code = payload.code
    this.details = payload.details
  }
}

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
}

function buildUrl(
  baseUrl: string,
  path: string,
  params?: RequestOptions['params'],
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = new URL(`${normalizedBase}${normalizedPath}`)

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    }
  }

  return url.toString()
}

async function parseErrorPayload(response: Response): Promise<ApiErrorPayload> {
  try {
    const json = (await response.json()) as Partial<ApiErrorPayload>
    return {
      message: json.message ?? `Request failed with status ${response.status}`,
      code: json.code,
      details: json.details,
    }
  } catch {
    return {
      message: response.statusText || `Request failed with status ${response.status}`,
    }
  }
}

/**
 * Creates a typed HTTP client bound to a base URL.
 */
export function createHttpClient(baseUrl: string) {
  async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { body, params, headers, ...rest } = options
    const url = buildUrl(baseUrl, path, params)

    const resolvedHeaders = new Headers(headers)
    if (body !== undefined && !resolvedHeaders.has('Content-Type')) {
      resolvedHeaders.set('Content-Type', 'application/json')
    }

    const response = await fetch(url, {
      ...rest,
      headers: resolvedHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
      const payload = await parseErrorPayload(response)
      throw new ApiError(response.status, payload)
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await response.json()) as T
  }

  return {
    get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'GET' }),
    post: <T>(
      path: string,
      body?: unknown,
      options?: Omit<RequestOptions, 'method' | 'body'>,
    ) => request<T>(path, { ...options, method: 'POST', body }),
    patch: <T>(
      path: string,
      body?: unknown,
      options?: Omit<RequestOptions, 'method' | 'body'>,
    ) => request<T>(path, { ...options, method: 'PATCH', body }),
    delete: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'DELETE' }),
  }
}

export const httpClient = createHttpClient(env.VITE_API_BASE_URL)
