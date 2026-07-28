import { useContext, useMemo } from 'react'
import type { BasicInfoValues, ProjectDetailsValues } from '../domain/resource.schemas'
import { EditBufferStateContext } from './editBufferContexts'

interface ResourceEditBufferView {
  basicInfoDraft: BasicInfoValues | undefined
  projectDetailsDraft: ProjectDetailsValues | undefined
  hasBufferedChanges: boolean
}

/** Buffer slice for a single resource. */
export function useResourceEditBuffer(resourceId: string): ResourceEditBufferView {
  const state = useContext(EditBufferStateContext)

  if (!state) {
    throw new Error('useResourceEditBuffer must be used within an EditBufferProvider')
  }

  const buffer = state[resourceId]

  return useMemo(
    () => ({
      basicInfoDraft: buffer?.basicInfo,
      projectDetailsDraft: buffer?.projectDetails,
      hasBufferedChanges: buffer !== undefined,
    }),
    [buffer],
  )
}
