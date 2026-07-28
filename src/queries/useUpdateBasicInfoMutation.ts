import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateBasicInfo } from '../api/resources.api'
import type { BasicInfoValues } from '../domain/resource.schemas'
import { syncResourceCache } from './syncResourceCache'

/** Draft-only path. Completed resources go through the edit buffer and `PUT`. */
export function useUpdateBasicInfoMutation(resourceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: BasicInfoValues) => updateBasicInfo(resourceId, values),
    onSuccess: (resource) => {
      syncResourceCache(queryClient, resource)
    },
  })
}
