import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '../api/ApiError'

/**
 * A 4xx from this backend is a business rule rejection — retrying only delays
 * showing the user a decision the server will repeat, so retries are reserved
 * for genuine transport/server failures.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (error instanceof ApiError && error.status < 500) {
            return false
          }
          return failureCount < 2
        },
      },
      mutations: {
        retry: false,
      },
    },
  })
}
