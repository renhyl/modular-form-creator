/**
 * Domain types mirroring the backend contract in
 * `backend/src/modules/resources/resource.dto.ts` and `resource.model.ts`.
 */

/** Status values the backend accepts. Transitions happen only via provisioning. */
export const RESOURCE_STATUSES = ['draft', 'completed'] as const

export type ResourceStatus = (typeof RESOURCE_STATUSES)[number]

/** Accepted `basicInfo.priority` values. */
export const PRIORITIES = ['low', 'medium', 'high'] as const

export type Priority = (typeof PRIORITIES)[number]

/** Accepted `projectDetails.category` values. */
export const PROJECT_CATEGORIES = ['internal', 'external', 'vendor'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

/** Accepted `projectDetails.options` values. */
export const TEAM_MEMBERS = [
  'FE devs',
  'BE devs',
  'Designer',
  'Data Eng',
  'Product Owner',
] as const

export type TeamMember = (typeof TEAM_MEMBERS)[number]

export interface BasicInfo {
  resourceName: string
  owner: string
  email: string
  description: string
  /** Empty string until the module has been filled in. */
  priority: Priority | ''
}

export interface ProjectDetails {
  projectName: string
  budget: string
  /** Empty string until the module has been filled in. */
  category: ProjectCategory | ''
  /** Digits only, kept as a string because the backend stores and validates it as one. */
  options: TeamMember[]
}

export interface Resource {
  _id: string
  resourceId: number
  name: string
  status: ResourceStatus
  basicInfo: BasicInfo
  projectDetails: ProjectDetails
  createdAt: string
  updatedAt: string
}

export interface PaginationMeta {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ResourceListResponse {
  items: Resource[]
  pagination: PaginationMeta
}

/** Body accepted by `PUT /api/resources/{id}`, used to persist buffered edits. */
export interface ResourcePayload {
  name: string
  basicInfo: BasicInfo
  projectDetails: ProjectDetails
}
