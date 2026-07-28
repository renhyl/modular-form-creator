import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createResource } from '../api/resources.api'
import type { CreateResourceValues } from '../domain/resource.schemas'
import { syncResourceCache } from './syncResourceCache'

/** Creates a draft resource. The name is immutable from this point on. */
export function useCreateResourceMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: CreateResourceValues) => createResource(values.resourceName),
    onSuccess: (resource) => {
      syncResourceCache(queryClient, resource)
    },
  })
}
