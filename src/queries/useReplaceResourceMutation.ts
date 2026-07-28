import { useMutation, useQueryClient } from '@tanstack/react-query'
import { replaceResource } from '../api/resources.api'
import type { ResourcePayload } from '../domain/resource.types'
import { syncResourceCache } from './syncResourceCache'

/**
 * Completed-only. Persists the buffered edits for both modules in the single
 * full update request the backend requires.
 */
export function useReplaceResourceMutation(resourceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ResourcePayload) => replaceResource(resourceId, payload),
    onSuccess: (resource) => {
      syncResourceCache(queryClient, resource)
    },
  })
}
