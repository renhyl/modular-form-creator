import type { BasicInfoValues, ProjectDetailsValues } from '../domain/resource.schemas'
import type {
  Resource,
  ResourceListResponse,
  ResourcePayload,
  ResourceStatus,
} from '../domain/resource.types'
import { apiRequest } from './apiClient'

/**
 * Filtering, sorting and pagination are all backend-driven — these map straight
 * onto the query params documented for `GET /api/resources`.
 */
export interface ListResourcesParams {
  page: number
  pageSize: number
  status: ResourceStatus | ''
  name: string
  sortOrder: 'asc' | 'desc'
}

/** The id segment accepts a numeric `resourceId` or a Mongo ObjectId. */
type ResourceId = string | number

const resourcePath = (resourceId: ResourceId) => `/api/resources/${resourceId}`

export function listResources(
  params: ListResourcesParams,
  signal?: AbortSignal,
): Promise<ResourceListResponse> {
  return apiRequest<ResourceListResponse>('/api/resources', {
    searchParams: { ...params },
    signal,
  })
}

export function getResource(
  resourceId: ResourceId,
  signal?: AbortSignal,
): Promise<Resource> {
  return apiRequest<Resource>(resourcePath(resourceId), { signal })
}

export function createResource(resourceName: string): Promise<Resource> {
  return apiRequest<Resource>('/api/resources', {
    method: 'POST',
    body: { resourceName },
  })
}

export function deleteResource(resourceId: ResourceId): Promise<Resource> {
  return apiRequest<Resource>(resourcePath(resourceId), { method: 'DELETE' })
}

/** Draft-only. The backend rejects partial payloads, so all fields are always sent. */
export function updateBasicInfo(
  resourceId: ResourceId,
  values: BasicInfoValues,
): Promise<Resource> {
  return apiRequest<Resource>(`${resourcePath(resourceId)}/basic-info`, {
    method: 'PATCH',
    body: values,
  })
}

/** Draft-only, and rejected until Basic Info is complete. */
export function updateProjectDetails(
  resourceId: ResourceId,
  values: ProjectDetailsValues,
): Promise<Resource> {
  return apiRequest<Resource>(`${resourcePath(resourceId)}/project-details`, {
    method: 'PATCH',
    body: values,
  })
}

/** The only endpoint that changes status. Draft-only, both modules must be complete. */
export function provisionResource(resourceId: ResourceId): Promise<Resource> {
  return apiRequest<Resource>(`${resourcePath(resourceId)}/provisioning`, {
    method: 'PATCH',
  })
}

/** Completed-only. Persists buffered edits for both modules in a single request. */
export function replaceResource(
  resourceId: ResourceId,
  payload: ResourcePayload,
): Promise<Resource> {
  return apiRequest<Resource>(resourcePath(resourceId), {
    method: 'PUT',
    body: payload,
  })
}
