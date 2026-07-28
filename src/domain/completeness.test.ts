import { describe, expect, it } from 'vitest'
import {
  COMPLETE_BASIC_INFO,
  COMPLETE_PROJECT_DETAILS,
  EMPTY_BASIC_INFO,
  EMPTY_PROJECT_DETAILS,
  makeResource,
} from '../test/resourceFixtures'
import {
  canProvision,
  countCompletedModules,
  isBasicInfoComplete,
  isProjectDetailsComplete,
  isProjectDetailsUnlocked,
} from './completeness'

describe('isBasicInfoComplete', () => {
  it('is false while any field is still empty', () => {
    expect(isBasicInfoComplete(EMPTY_BASIC_INFO)).toBe(false)
  })

  it('is true once every field has a value', () => {
    expect(isBasicInfoComplete(COMPLETE_BASIC_INFO)).toBe(true)
  })

  it.each(['owner', 'email', 'description', 'priority'] as const)(
    'is false when %s alone is missing',
    (field) => {
      expect(isBasicInfoComplete({ ...COMPLETE_BASIC_INFO, [field]: '' })).toBe(false)
    },
  )
})

describe('isProjectDetailsComplete', () => {
  it('is false while any field is still empty', () => {
    expect(isProjectDetailsComplete(EMPTY_PROJECT_DETAILS)).toBe(false)
  })

  it('is false when no team member is selected', () => {
    expect(
      isProjectDetailsComplete({ ...COMPLETE_PROJECT_DETAILS, options: [] }),
    ).toBe(false)
  })

  it('is true once every field has a value', () => {
    expect(isProjectDetailsComplete(COMPLETE_PROJECT_DETAILS)).toBe(true)
  })
})

describe('countCompletedModules', () => {
  it('counts each module independently', () => {
    expect(countCompletedModules(makeResource())).toBe(0)
    expect(
      countCompletedModules(makeResource({ basicInfo: COMPLETE_BASIC_INFO })),
    ).toBe(1)
    expect(
      countCompletedModules(
        makeResource({
          basicInfo: COMPLETE_BASIC_INFO,
          projectDetails: COMPLETE_PROJECT_DETAILS,
        }),
      ),
    ).toBe(2)
  })
})

describe('isProjectDetailsUnlocked', () => {
  it('is locked for a draft whose Basic Info is incomplete', () => {
    expect(isProjectDetailsUnlocked(makeResource())).toBe(false)
  })

  it('unlocks once Basic Info is complete', () => {
    expect(
      isProjectDetailsUnlocked(makeResource({ basicInfo: COMPLETE_BASIC_INFO })),
    ).toBe(true)
  })

  it('is unlocked for a completed resource regardless of module order', () => {
    // The ordering rule is a draft-only backend gate; completed resources are
    // edited through the buffer and a full PUT.
    expect(
      isProjectDetailsUnlocked(
        makeResource({ status: 'completed', basicInfo: EMPTY_BASIC_INFO }),
      ),
    ).toBe(true)
  })
})

describe('canProvision', () => {
  it('is false while either module is incomplete', () => {
    expect(canProvision(makeResource())).toBe(false)
    expect(canProvision(makeResource({ basicInfo: COMPLETE_BASIC_INFO }))).toBe(false)
    expect(
      canProvision(makeResource({ projectDetails: COMPLETE_PROJECT_DETAILS })),
    ).toBe(false)
  })

  it('is true for a draft with both modules complete', () => {
    expect(
      canProvision(
        makeResource({
          basicInfo: COMPLETE_BASIC_INFO,
          projectDetails: COMPLETE_PROJECT_DETAILS,
        }),
      ),
    ).toBe(true)
  })

  it('is false for a completed resource, which cannot be provisioned again', () => {
    expect(
      canProvision(
        makeResource({
          status: 'completed',
          basicInfo: COMPLETE_BASIC_INFO,
          projectDetails: COMPLETE_PROJECT_DETAILS,
        }),
      ),
    ).toBe(false)
  })
})
