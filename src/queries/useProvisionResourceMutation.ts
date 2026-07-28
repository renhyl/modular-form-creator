import { useMutation, useQueryClient } from '@tanstack/react-query'
import { provisionResource } from '../api/resources.api'
import { syncResourceCache } from './syncResourceCache'

/** The only status transition: `draft -> completed`, and it is not repeatable. */
export function useProvisionResourceMutation(resourceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => provisionResource(resourceId),
    onSuccess: (resource) => {
      syncResourceCache(queryClient, resource)
    },
  })
}
