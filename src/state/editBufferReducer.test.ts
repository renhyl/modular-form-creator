import { describe, expect, it } from 'vitest'
import {
  VALID_BASIC_INFO_VALUES,
  VALID_PROJECT_DETAILS_VALUES,
} from '../test/resourceFixtures'
import type { EditBufferState } from './editBuffer.types'
import { editBufferReducer, initialEditBufferState } from './editBufferReducer'

const setBasicInfo = (resourceId: string) =>
  ({
    type: 'setDraft',
    resourceId,
    draft: { basicInfo: VALID_BASIC_INFO_VALUES },
  }) as const

const setProjectDetails = (resourceId: string) =>
  ({
    type: 'setDraft',
    resourceId,
    draft: { projectDetails: VALID_PROJECT_DETAILS_VALUES },
  }) as const

describe('editBufferReducer', () => {
  it('starts empty', () => {
    expect(initialEditBufferState).toEqual({})
  })

  it('stores a draft for a resource', () => {
    const state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    expect(state['1']?.basicInfo).toEqual(VALID_BASIC_INFO_VALUES)
    expect(state['1']?.projectDetails).toBeUndefined()
  })

  it('merges a second module into the same resource entry', () => {
    let state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    state = editBufferReducer(state, setProjectDetails('1'))

    expect(state['1']?.basicInfo).toEqual(VALID_BASIC_INFO_VALUES)
    expect(state['1']?.projectDetails).toEqual(VALID_PROJECT_DETAILS_VALUES)
  })

  it('keeps resources isolated from one another', () => {
    let state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    state = editBufferReducer(state, setProjectDetails('2'))

    expect(state['1']?.projectDetails).toBeUndefined()
    expect(state['2']?.basicInfo).toBeUndefined()
  })

  it('clears one module while leaving the other in place', () => {
    let state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    state = editBufferReducer(state, setProjectDetails('1'))
    state = editBufferReducer(state, {
      type: 'clearDraft',
      resourceId: '1',
      module: 'basicInfo',
    })

    expect(state['1']?.basicInfo).toBeUndefined()
    expect(state['1']?.projectDetails).toEqual(VALID_PROJECT_DETAILS_VALUES)
  })

  it('drops the resource entry once its last module is cleared', () => {
    // "Has unsaved changes" is a presence check, so an emptied buffer must not
    // linger as `{}` and keep the commit bar on screen.
    let state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    state = editBufferReducer(state, {
      type: 'clearDraft',
      resourceId: '1',
      module: 'basicInfo',
    })

    expect(Object.hasOwn(state, '1')).toBe(false)
  })

  it('returns the same state when clearing a module that is not buffered', () => {
    const state: EditBufferState = editBufferReducer(
      initialEditBufferState,
      setBasicInfo('1'),
    )
    const next = editBufferReducer(state, {
      type: 'clearDraft',
      resourceId: '1',
      module: 'projectDetails',
    })

    expect(next).toBe(state)
  })

  it('returns the same state when clearing an unknown resource', () => {
    const state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))

    expect(
      editBufferReducer(state, { type: 'clearDraft', resourceId: '9', module: 'basicInfo' }),
    ).toBe(state)
    expect(editBufferReducer(state, { type: 'clearBuffer', resourceId: '9' })).toBe(state)
  })

  it('removes every module for a resource on clearBuffer', () => {
    let state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    state = editBufferReducer(state, setProjectDetails('1'))
    state = editBufferReducer(state, setBasicInfo('2'))
    state = editBufferReducer(state, { type: 'clearBuffer', resourceId: '1' })

    expect(Object.hasOwn(state, '1')).toBe(false)
    expect(state['2']?.basicInfo).toEqual(VALID_BASIC_INFO_VALUES)
  })

  it('never mutates the previous state', () => {
    const state = editBufferReducer(initialEditBufferState, setBasicInfo('1'))
    const next = editBufferReducer(state, setProjectDetails('1'))

    expect(next).not.toBe(state)
    expect(state['1']?.projectDetails).toBeUndefined()
  })
})
