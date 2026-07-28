import { useContext } from 'react'
import { EditBufferActionsContext } from './editBufferContexts'
import type { EditBufferActions } from './editBuffer.types'

/** Stable buffer actions. Consuming these never re-renders on buffer changes. */
export function useEditBufferActions(): EditBufferActions {
  const actions = useContext(EditBufferActionsContext)

  if (!actions) {
    throw new Error('useEditBufferActions must be used within an EditBufferProvider')
  }

  return actions
}
