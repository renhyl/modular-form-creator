import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProjectDetails } from '../api/resources.api'
import type { ProjectDetailsValues } from '../domain/resource.schemas'
import { syncResourceCache } from './syncResourceCache'

/** Draft-only path, rejected by the backend until Basic Info is complete. */
export function useUpdateProjectDetailsMutation(resourceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ProjectDetailsValues) =>
      updateProjectDetails(resourceId, values),
    onSuccess: (resource) => {
      syncResourceCache(queryClient, resource)
    },
  })
}
