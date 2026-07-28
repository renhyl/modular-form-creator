import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listResources, type ListResourcesParams } from '../api/resources.api'
import { resourceKeys } from './resourceKeys'

/**
 * Filtering, sorting and pagination are delegated to the backend. Previous
 * results are kept while the next page loads so the table does not collapse to
 * an empty state between keystrokes.
 */
export function useResourcesQuery(params: ListResourcesParams) {
  return useQuery({
    queryKey: resourceKeys.list(params),
    queryFn: ({ signal }) => listResources(params, signal),
    placeholderData: keepPreviousData,
  })
}
