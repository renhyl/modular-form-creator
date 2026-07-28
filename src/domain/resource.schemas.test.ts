import { describe, expect, it } from 'vitest'
import {
  VALID_BASIC_INFO_VALUES,
  VALID_PROJECT_DETAILS_VALUES,
} from '../test/resourceFixtures'
import {
  basicInfoSchema,
  createResourceSchema,
  projectDetailsSchema,
} from './resource.schemas'

/**
 * These assertions encode the backend validators in
 * `backend/src/modules/resources/resource.service.ts`. If the two ever drift,
 * the frontend would start accepting input the API rejects.
 */

function firstError(result: { success: boolean; error?: { issues: { message: string }[] } }) {
  return result.error?.issues[0]?.message
}

describe('createResourceSchema', () => {
  it('trims the submitted name', () => {
    const result = createResourceSchema.safeParse({ resourceName: '  Alpha One  ' })
    expect(result.success).toBe(true)
    expect(result.data?.resourceName).toBe('Alpha One')
  })

  it('rejects a name that is only whitespace', () => {
    expect(createResourceSchema.safeParse({ resourceName: '   ' }).success).toBe(false)
  })

  it.each(['Alpha_One', 'Alpha!', 'Alpha.One', 'Ålpha'])(
    'rejects the unsupported character in %s',
    (resourceName) => {
      expect(createResourceSchema.safeParse({ resourceName }).success).toBe(false)
    },
  )

  it.each(['Alpha One', 'alpha-one', 'Alpha 123', '123'])('accepts %s', (resourceName) => {
    expect(createResourceSchema.safeParse({ resourceName }).success).toBe(true)
  })

  it('rejects names longer than 255 characters', () => {
    expect(
      createResourceSchema.safeParse({ resourceName: 'a'.repeat(256) }).success,
    ).toBe(false)
    expect(
      createResourceSchema.safeParse({ resourceName: 'a'.repeat(255) }).success,
    ).toBe(true)
  })
})

describe('basicInfoSchema', () => {
  it('accepts a fully valid module', () => {
    expect(basicInfoSchema.safeParse(VALID_BASIC_INFO_VALUES).success).toBe(true)
  })

  it('trims every free-text field', () => {
    const result = basicInfoSchema.safeParse({
      ...VALID_BASIC_INFO_VALUES,
      owner: '  Ann Lee  ',
      email: '  ann@example.com  ',
      description: '  Some text  ',
    })
    expect(result.data).toMatchObject({
      owner: 'Ann Lee',
      email: 'ann@example.com',
      description: 'Some text',
    })
  })

  it.each(['Ann3', 'Ann-Lee', 'Ann.Lee'])('rejects owner %s', (owner) => {
    expect(basicInfoSchema.safeParse({ ...VALID_BASIC_INFO_VALUES, owner }).success).toBe(
      false,
    )
  })

  it.each(['plainstring', 'no@domain', 'spaces in@mail.com', 'a@b'])(
    'rejects email %s',
    (email) => {
      expect(
        basicInfoSchema.safeParse({ ...VALID_BASIC_INFO_VALUES, email }).success,
      ).toBe(false)
    },
  )

  it('rejects descriptions longer than 1000 characters', () => {
    expect(
      basicInfoSchema.safeParse({
        ...VALID_BASIC_INFO_VALUES,
        description: 'a'.repeat(1001),
      }).success,
    ).toBe(false)
  })

  it('reports an unanswered priority as required', () => {
    const missing = basicInfoSchema.safeParse({
      ...VALID_BASIC_INFO_VALUES,
      priority: undefined,
    })
    expect(missing.success).toBe(false)
    expect(firstError(missing)).toBe('Priority is required')
  })

  it('reports a reset priority select as required rather than as an enum error', () => {
    const cleared = basicInfoSchema.safeParse({
      ...VALID_BASIC_INFO_VALUES,
      priority: '',
    })
    expect(cleared.success).toBe(false)
    expect(firstError(cleared)).toBe('Priority is required')
  })

  it('rejects a priority outside the accepted set', () => {
    expect(
      basicInfoSchema.safeParse({ ...VALID_BASIC_INFO_VALUES, priority: 'urgent' })
        .success,
    ).toBe(false)
  })
})

describe('projectDetailsSchema', () => {
  it('accepts a fully valid module', () => {
    expect(projectDetailsSchema.safeParse(VALID_PROJECT_DETAILS_VALUES).success).toBe(
      true,
    )
  })

  it.each(['12.5', '-5', '1 000', 'abc', '1e3'])('rejects budget %s', (budget) => {
    expect(
      projectDetailsSchema.safeParse({ ...VALID_PROJECT_DETAILS_VALUES, budget })
        .success,
    ).toBe(false)
  })

  it('accepts a whole-number budget as a string', () => {
    const result = projectDetailsSchema.safeParse({
      ...VALID_PROJECT_DETAILS_VALUES,
      budget: ' 42 ',
    })
    expect(result.data?.budget).toBe('42')
  })

  it('requires at least one team member', () => {
    const result = projectDetailsSchema.safeParse({
      ...VALID_PROJECT_DETAILS_VALUES,
      options: [],
    })
    expect(result.success).toBe(false)
    expect(firstError(result)).toBe('At least one team member is required')
  })

  it('rejects a team member the backend does not accept', () => {
    expect(
      projectDetailsSchema.safeParse({
        ...VALID_PROJECT_DETAILS_VALUES,
        options: ['FE devs', 'QA'],
      }).success,
    ).toBe(false)
  })

  it('reports an unanswered category as required', () => {
    const result = projectDetailsSchema.safeParse({
      ...VALID_PROJECT_DETAILS_VALUES,
      category: undefined,
    })
    expect(result.success).toBe(false)
    expect(firstError(result)).toBe('Category is required')
  })
})
