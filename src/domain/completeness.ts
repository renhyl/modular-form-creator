import type { BasicInfo, ProjectDetails, Resource } from './resource.types'

/**
 * Module completeness intentionally mirrors `isBasicInfoComplete` /
 * `isProjectDetailsComplete` in `backend/src/modules/resources/resource.service.ts`:
 * every field simply has to be non-empty. It is a weaker check than the field
 * validators, and the two must not be conflated — gating the UI on validation
 * rules the backend does not apply for gating would make the frontend disagree
 * with the server about what is unlocked.
 */
export function isBasicInfoComplete(basicInfo: BasicInfo): boolean {
  return Boolean(
    basicInfo.resourceName &&
      basicInfo.owner &&
      basicInfo.email &&
      basicInfo.description &&
      basicInfo.priority,
  )
}

export function isProjectDetailsComplete(projectDetails: ProjectDetails): boolean {
  return Boolean(
    projectDetails.projectName &&
      projectDetails.budget &&
      projectDetails.category &&
      projectDetails.options.length > 0,
  )
}

/** Number of completed modules, used for progress display. */
export function countCompletedModules(resource: Resource): number {
  return (
    Number(isBasicInfoComplete(resource.basicInfo)) +
    Number(isProjectDetailsComplete(resource.projectDetails))
  )
}

/**
 * Project Details is gated behind Basic Info for drafts only. Completed
 * resources are edited through the buffer + `PUT`, which the backend does not
 * gate on module order.
 */
export function isProjectDetailsUnlocked(resource: Resource): boolean {
  return resource.status === 'completed' || isBasicInfoComplete(resource.basicInfo)
}

/** Provisioning is draft-only and requires both modules complete. */
export function canProvision(resource: Resource): boolean {
  return (
    resource.status === 'draft' &&
    isBasicInfoComplete(resource.basicInfo) &&
    isProjectDetailsComplete(resource.projectDetails)
  )
}
