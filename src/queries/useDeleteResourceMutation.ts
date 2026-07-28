import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteResource } from '../api/resources.api'
import { resourceKeys } from './resourceKeys'

export function useDeleteResourceMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (resourceId: number) => deleteResource(resourceId),
    onSuccess: (resource) => {
      queryClient.removeQueries({
        queryKey: resourceKeys.detail(String(resource.resourceId)),
      })
      void queryClient.invalidateQueries({ queryKey: resourceKeys.lists() })
    },
  })
}
