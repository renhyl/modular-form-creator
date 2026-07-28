import type { ListResourcesParams } from '../api/resources.api'

/**
 * Hierarchical query keys so a single `lists()` invalidation refreshes every
 * filter/sort/page combination without touching cached detail entries.
 */
export const resourceKeys = {
  all: ['resources'] as const,
  lists: () => [...resourceKeys.all, 'list'] as const,
  list: (params: ListResourcesParams) => [...resourceKeys.lists(), params] as const,
  details: () => [...resourceKeys.all, 'detail'] as const,
  detail: (resourceId: string) => [...resourceKeys.details(), resourceId] as const,
}
