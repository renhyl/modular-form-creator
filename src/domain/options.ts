import type { SelectOption } from '../design-system'
import {
  PRIORITIES,
  PROJECT_CATEGORIES,
  TEAM_MEMBERS,
  type Priority,
  type ProjectCategory,
} from './resource.types'

/** Placeholder shown for a not-yet-answered select, and for empty summary values. */
export const EMPTY_VALUE_LABEL = 'Not provided'

const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  internal: 'Internal',
  external: 'External',
  vendor: 'Vendor',
}

export const PRIORITY_OPTIONS: SelectOption[] = PRIORITIES.map((value) => ({
  value,
  label: PRIORITY_LABELS[value],
}))

export const PROJECT_CATEGORY_OPTIONS: SelectOption[] = PROJECT_CATEGORIES.map(
  (value) => ({ value, label: PROJECT_CATEGORY_LABELS[value] }),
)

/** `CheckboxGroup` takes plain strings, and the backend stores these labels verbatim. */
export const TEAM_MEMBER_OPTIONS: string[] = [...TEAM_MEMBERS]

export function getPriorityLabel(value: Priority | ''): string {
  return value ? PRIORITY_LABELS[value] : EMPTY_VALUE_LABEL
}

export function getProjectCategoryLabel(value: ProjectCategory | ''): string {
  return value ? PROJECT_CATEGORY_LABELS[value] : EMPTY_VALUE_LABEL
}
