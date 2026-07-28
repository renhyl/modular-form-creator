/**
 * Error carrying the backend's `{ message, details }` payload alongside the HTTP
 * status, so callers can distinguish a business rule rejection (400) from a
 * missing resource (404) without re-parsing response bodies.
 */
export class ApiError extends Error {
  readonly status: number
  readonly details: Record<string, unknown> | undefined

  constructor(status: number, message: string, details?: Record<string, unknown>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}

/** Reduces an unknown query/mutation error to a message safe to render. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message
  }
  return 'Something went wrong. Please try again.'
}
