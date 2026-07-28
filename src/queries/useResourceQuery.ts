import { useQuery } from '@tanstack/react-query'
import { getResource } from '../api/resources.api'
import { resourceKeys } from './resourceKeys'

/** Loads one resource. Shared by the overview, details and both module pages. */
export function useResourceQuery(resourceId: string) {
  return useQuery({
    queryKey: resourceKeys.detail(resourceId),
    queryFn: ({ signal }) => getResource(resourceId, signal),
    enabled: resourceId.length > 0,
  })
}
