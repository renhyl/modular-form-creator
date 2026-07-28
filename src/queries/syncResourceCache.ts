import type { QueryClient } from '@tanstack/react-query'
import type { Resource } from '../domain/resource.types'
import { resourceKeys } from './resourceKeys'

/**
 * Every write endpoint returns the full updated resource, so the detail cache is
 * seeded directly instead of triggering a refetch. Both id forms are written
 * because the backend accepts either as a route segment.
 */
export function syncResourceCache(queryClient: QueryClient, resource: Resource): void {
  queryClient.setQueryData(resourceKeys.detail(String(resource.resourceId)), resource)
  queryClient.setQueryData(resourceKeys.detail(resource._id), resource)
  void queryClient.invalidateQueries({ queryKey: resourceKeys.lists() })
}
