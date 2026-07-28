import { z } from 'zod'
import { PRIORITIES, PROJECT_CATEGORIES, TEAM_MEMBERS } from './resource.types'

/**
 * Form validation mirroring the backend validators in
 * `backend/src/modules/resources/resource.service.ts`. Keeping the patterns and
 * limits identical means a form that passes locally is never rejected by the
 * API for a rule the user could have been warned about up front.
 */
const NAME_PATTERN = /^[A-Za-z0-9 -]+$/
const OWNER_PATTERN = /^[A-Za-z ]+$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DIGITS_PATTERN = /^\d+$/

/**
 * A `<select>` reports `''` for its placeholder option, so that is the value the
 * form actually holds before the user answers. Accepting `''` on input and
 * narrowing it away on output keeps the form value and the DOM in agreement —
 * defaulting to `undefined` instead would make React Hook Form see a pristine
 * form as already modified — while the parsed result stays narrow enough to send
 * straight to the API.
 */
function requiredChoice<const TValues extends readonly [string, ...string[]]>(
  values: TValues,
  message: string,
) {
  return z
    .union([z.enum(values), z.literal('')], { error: message })
    .superRefine((value, ctx) => {
      if (value === '') {
        ctx.addIssue({ code: 'custom', message })
      }
    })
    .transform((value) => value as TValues[number])
}

const resourceNameSchema = z
  .string()
  .trim()
  .min(1, 'Resource name is required')
  .max(255, 'Resource name must be at most 255 characters long')
  .regex(
    NAME_PATTERN,
    'Resource name can contain only letters, numbers, spaces, and hyphens',
  )

export const createResourceSchema = z.object({
  resourceName: resourceNameSchema,
})

export type CreateResourceValues = z.infer<typeof createResourceSchema>

export const basicInfoSchema = z.object({
  resourceName: resourceNameSchema,
  owner: z
    .string()
    .trim()
    .min(1, 'Owner is required')
    .max(255, 'Owner must be at most 255 characters long')
    .regex(OWNER_PATTERN, 'Owner can contain only letters and spaces'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .regex(EMAIL_PATTERN, 'Email must be a valid email address'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(1000, 'Description must be at most 1000 characters long'),
  priority: requiredChoice(PRIORITIES, 'Priority is required'),
})

/** What the form holds while being edited — an unanswered select is `''`. */
export type BasicInfoFormValues = z.input<typeof basicInfoSchema>

/** What validation produces, narrow enough to send to the API. */
export type BasicInfoValues = z.output<typeof basicInfoSchema>

export const projectDetailsSchema = z.object({
  projectName: z
    .string()
    .trim()
    .min(1, 'Project name is required')
    .max(255, 'Project name must be at most 255 characters long')
    .regex(
      NAME_PATTERN,
      'Project name can contain only letters, numbers, spaces, and hyphens',
    ),
  budget: z
    .string()
    .trim()
    .min(1, 'Budget is required')
    .regex(DIGITS_PATTERN, 'Budget must contain only digits'),
  category: requiredChoice(PROJECT_CATEGORIES, 'Category is required'),
  options: z
    .array(z.enum(TEAM_MEMBERS))
    .min(1, 'At least one team member is required'),
})

export type ProjectDetailsFormValues = z.input<typeof projectDetailsSchema>

export type ProjectDetailsValues = z.output<typeof projectDetailsSchema>
