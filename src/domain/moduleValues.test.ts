import { describe, expect, it } from 'vitest'
import {
  COMPLETE_BASIC_INFO,
  COMPLETE_PROJECT_DETAILS,
  EMPTY_BASIC_INFO,
  EMPTY_PROJECT_DETAILS,
  VALID_BASIC_INFO_VALUES,
  VALID_PROJECT_DETAILS_VALUES,
  makeResource,
} from '../test/resourceFixtures'
import {
  buildResourcePayload,
  isSameBasicInfo,
  isSameProjectDetails,
  resolveBasicInfo,
  resolveProjectDetails,
  toBasicInfoFormValues,
  toProjectDetailsFormValues,
} from './moduleValues'

describe('form value conversion', () => {
  // The form value has to match what a `<select>` actually reports for its
  // placeholder option. Mapping to `undefined` instead would leave a freshly
  // loaded form permanently dirty, because the DOM would disagree with the
  // default the moment the field registered.
  it('keeps an unanswered priority as an empty string', () => {
    expect(toBasicInfoFormValues(EMPTY_BASIC_INFO).priority).toBe('')
  })

  it('keeps an answered priority', () => {
    expect(toBasicInfoFormValues(COMPLETE_BASIC_INFO).priority).toBe('high')
  })

  it('keeps an unanswered category as an empty string', () => {
    expect(toProjectDetailsFormValues(EMPTY_PROJECT_DETAILS).category).toBe('')
  })

  it('round-trips a persisted module without reporting a change', () => {
    expect(toBasicInfoFormValues(COMPLETE_BASIC_INFO)).toEqual(COMPLETE_BASIC_INFO)
    expect(toProjectDetailsFormValues(COMPLETE_PROJECT_DETAILS)).toEqual(
      COMPLETE_PROJECT_DETAILS,
    )
  })

  it('copies the team member array instead of aliasing it', () => {
    const values = toProjectDetailsFormValues(COMPLETE_PROJECT_DETAILS)
    values.options.push('BE devs')
    expect(COMPLETE_PROJECT_DETAILS.options).toEqual(['FE devs', 'Designer'])
  })
})

describe('isSameBasicInfo', () => {
  it('is true when nothing changed', () => {
    expect(isSameBasicInfo(VALID_BASIC_INFO_VALUES, COMPLETE_BASIC_INFO)).toBe(true)
  })

  it.each([
    ['owner', 'Bob Stone'],
    ['email', 'bob@example.com'],
    ['description', 'Something else.'],
  ] as const)('detects a change to %s', (field, value) => {
    expect(
      isSameBasicInfo({ ...VALID_BASIC_INFO_VALUES, [field]: value }, COMPLETE_BASIC_INFO),
    ).toBe(false)
  })

  it('detects a change to priority', () => {
    expect(
      isSameBasicInfo(
        { ...VALID_BASIC_INFO_VALUES, priority: 'low' },
        COMPLETE_BASIC_INFO,
      ),
    ).toBe(false)
  })
})

describe('isSameProjectDetails', () => {
  it('is true when nothing changed', () => {
    expect(
      isSameProjectDetails(VALID_PROJECT_DETAILS_VALUES, COMPLETE_PROJECT_DETAILS),
    ).toBe(true)
  })

  it('ignores the order of team members', () => {
    expect(
      isSameProjectDetails(
        { ...VALID_PROJECT_DETAILS_VALUES, options: ['Designer', 'FE devs'] },
        COMPLETE_PROJECT_DETAILS,
      ),
    ).toBe(true)
  })

  it('detects an added team member', () => {
    expect(
      isSameProjectDetails(
        { ...VALID_PROJECT_DETAILS_VALUES, options: ['FE devs', 'Designer', 'BE devs'] },
        COMPLETE_PROJECT_DETAILS,
      ),
    ).toBe(false)
  })

  it('detects a removed team member', () => {
    expect(
      isSameProjectDetails(
        { ...VALID_PROJECT_DETAILS_VALUES, options: ['FE devs'] },
        COMPLETE_PROJECT_DETAILS,
      ),
    ).toBe(false)
  })

  it('detects a changed budget', () => {
    expect(
      isSameProjectDetails(
        { ...VALID_PROJECT_DETAILS_VALUES, budget: '99' },
        COMPLETE_PROJECT_DETAILS,
      ),
    ).toBe(false)
  })
})

describe('resolving buffered values', () => {
  const resource = makeResource({
    status: 'completed',
    basicInfo: COMPLETE_BASIC_INFO,
    projectDetails: COMPLETE_PROJECT_DETAILS,
  })

  it('falls back to the persisted values when nothing is buffered', () => {
    expect(resolveBasicInfo(resource, undefined)).toBe(COMPLETE_BASIC_INFO)
    expect(resolveProjectDetails(resource, undefined)).toBe(COMPLETE_PROJECT_DETAILS)
  })

  it('prefers buffered values when present', () => {
    const draft = { ...VALID_BASIC_INFO_VALUES, owner: 'Bob Stone' }
    expect(resolveBasicInfo(resource, draft).owner).toBe('Bob Stone')
  })
})

describe('buildResourcePayload', () => {
  it('derives the immutable name from basicInfo.resourceName', () => {
    const payload = buildResourcePayload(COMPLETE_BASIC_INFO, COMPLETE_PROJECT_DETAILS)
    expect(payload.name).toBe(COMPLETE_BASIC_INFO.resourceName)
    expect(payload.basicInfo).toBe(COMPLETE_BASIC_INFO)
    expect(payload.projectDetails).toBe(COMPLETE_PROJECT_DETAILS)
  })
})
