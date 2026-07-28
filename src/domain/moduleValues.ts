import type {
  BasicInfoFormValues,
  BasicInfoValues,
  ProjectDetailsFormValues,
  ProjectDetailsValues,
} from './resource.schemas'
import type {
  BasicInfo,
  ProjectDetails,
  Resource,
  ResourcePayload,
} from './resource.types'

/**
 * The persisted shape already matches what the form holds: an unanswered select
 * is `''` on both sides, so the values map across directly and a freshly loaded
 * form reads as pristine.
 */
export function toBasicInfoFormValues(basicInfo: BasicInfo): BasicInfoFormValues {
  return {
    resourceName: basicInfo.resourceName,
    owner: basicInfo.owner,
    email: basicInfo.email,
    description: basicInfo.description,
    priority: basicInfo.priority,
  }
}

export function toProjectDetailsFormValues(
  projectDetails: ProjectDetails,
): ProjectDetailsFormValues {
  return {
    projectName: projectDetails.projectName,
    budget: projectDetails.budget,
    category: projectDetails.category,
    options: [...projectDetails.options],
  }
}

/**
 * Used to decide whether submitted values are worth buffering. Without this a
 * completed resource would advertise unsaved changes after a no-op save.
 */
export function isSameBasicInfo(values: BasicInfoValues, basicInfo: BasicInfo): boolean {
  return (
    values.resourceName === basicInfo.resourceName &&
    values.owner === basicInfo.owner &&
    values.email === basicInfo.email &&
    values.description === basicInfo.description &&
    values.priority === basicInfo.priority
  )
}

export function isSameProjectDetails(
  values: ProjectDetailsValues,
  projectDetails: ProjectDetails,
): boolean {
  return (
    values.projectName === projectDetails.projectName &&
    values.budget === projectDetails.budget &&
    values.category === projectDetails.category &&
    values.options.length === projectDetails.options.length &&
    values.options.every((option) => projectDetails.options.includes(option))
  )
}

/** Buffered values win over the persisted ones when present. */
export function resolveBasicInfo(
  resource: Resource,
  draft: BasicInfoValues | undefined,
): BasicInfo {
  return draft ?? resource.basicInfo
}

export function resolveProjectDetails(
  resource: Resource,
  draft: ProjectDetailsValues | undefined,
): ProjectDetails {
  return draft ?? resource.projectDetails
}

/**
 * Body for `PUT /api/resources/{id}`. `name` mirrors `basicInfo.resourceName`,
 * which the backend enforces as unchanged since creation.
 */
export function buildResourcePayload(
  basicInfo: BasicInfo,
  projectDetails: ProjectDetails,
): ResourcePayload {
  return {
    name: basicInfo.resourceName,
    basicInfo,
    projectDetails,
  }
}
