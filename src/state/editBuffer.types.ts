import type { BasicInfoValues, ProjectDetailsValues } from '../domain/resource.schemas'

export type ModuleKey = 'basicInfo' | 'projectDetails'

/** Not-yet-persisted edits for one completed resource. */
export interface ResourceEditBuffer {
  basicInfo?: BasicInfoValues
  projectDetails?: ProjectDetailsValues
}

/**
 * Keyed by the resource id from the route. Held in React state only — never in
 * `localStorage`/`sessionStorage` — because the buffer is required to be lost on
 * refresh or close.
 */
export type EditBufferState = Record<string, ResourceEditBuffer | undefined>

export type EditBufferAction =
  | { type: 'setDraft'; resourceId: string; draft: ResourceEditBuffer }
  | { type: 'clearDraft'; resourceId: string; module: ModuleKey }
  | { type: 'clearBuffer'; resourceId: string }

export interface EditBufferActions {
  setBasicInfoDraft(resourceId: string, values: BasicInfoValues): void
  setProjectDetailsDraft(resourceId: string, values: ProjectDetailsValues): void
  clearDraft(resourceId: string, module: ModuleKey): void
  clearBuffer(resourceId: string): void
}
