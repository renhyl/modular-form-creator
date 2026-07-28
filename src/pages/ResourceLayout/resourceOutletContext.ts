import { useOutletContext } from 'react-router-dom'
import type { Resource } from '../../domain/resource.types'

export interface ResourceOutletContext {
  resource: Resource
  /** The raw route segment, reused as the cache key and the buffer key. */
  resourceId: string
}

/**
 * Child pages read the already-loaded resource instead of fetching it again.
 * `ResourceLayout` guarantees it is present, so this is non-nullable by design.
 */
export function useResourceContext(): ResourceOutletContext {
  return useOutletContext<ResourceOutletContext>()
}
