import type { BasicInfoValues, ProjectDetailsValues } from '../domain/resource.schemas'
import type { BasicInfo, ProjectDetails, Resource } from '../domain/resource.types'

export const EMPTY_BASIC_INFO: BasicInfo = {
  resourceName: 'Alpha Resource',
  owner: '',
  email: '',
  description: '',
  priority: '',
}

export const COMPLETE_BASIC_INFO: BasicInfo = {
  resourceName: 'Alpha Resource',
  owner: 'Ann Lee',
  email: 'ann@example.com',
  description: 'A resource used in tests.',
  priority: 'high',
}

export const EMPTY_PROJECT_DETAILS: ProjectDetails = {
  projectName: '',
  budget: '',
  category: '',
  options: [],
}

export const COMPLETE_PROJECT_DETAILS: ProjectDetails = {
  projectName: 'Alpha Rollout',
  budget: '50000',
  category: 'internal',
  options: ['FE devs', 'Designer'],
}

export const VALID_BASIC_INFO_VALUES: BasicInfoValues = {
  resourceName: 'Alpha Resource',
  owner: 'Ann Lee',
  email: 'ann@example.com',
  description: 'A resource used in tests.',
  priority: 'high',
}

export const VALID_PROJECT_DETAILS_VALUES: ProjectDetailsValues = {
  projectName: 'Alpha Rollout',
  budget: '50000',
  category: 'internal',
  options: ['FE devs', 'Designer'],
}

export function makeResource(overrides: Partial<Resource> = {}): Resource {
  return {
    _id: '6a68e64f6fe52a2f1d427e14',
    resourceId: 1,
    name: 'Alpha Resource',
    status: 'draft',
    basicInfo: EMPTY_BASIC_INFO,
    projectDetails: EMPTY_PROJECT_DETAILS,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}
