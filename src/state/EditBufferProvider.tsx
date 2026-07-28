import { useMemo, useReducer, type ReactNode } from 'react'
import {
  EditBufferActionsContext,
  EditBufferStateContext,
} from './editBufferContexts'
import type { EditBufferActions } from './editBuffer.types'
import { editBufferReducer, initialEditBufferState } from './editBufferReducer'

interface EditBufferProviderProps {
  children: ReactNode
}

/**
 * Holds unsaved edits for completed resources. Mounted above the router so the
 * buffer survives navigation between a resource's module pages, and lives only
 * in memory so a refresh or close discards it, as the workflow requires.
 */
export function EditBufferProvider({ children }: EditBufferProviderProps) {
  const [state, dispatch] = useReducer(editBufferReducer, initialEditBufferState)

  const actions = useMemo<EditBufferActions>(
    () => ({
      setBasicInfoDraft: (resourceId, values) =>
        dispatch({ type: 'setDraft', resourceId, draft: { basicInfo: values } }),
      setProjectDetailsDraft: (resourceId, values) =>
        dispatch({ type: 'setDraft', resourceId, draft: { projectDetails: values } }),
      clearDraft: (resourceId, module) =>
        dispatch({ type: 'clearDraft', resourceId, module }),
      clearBuffer: (resourceId) => dispatch({ type: 'clearBuffer', resourceId }),
    }),
    [],
  )

  return (
    <EditBufferActionsContext.Provider value={actions}>
      <EditBufferStateContext.Provider value={state}>
        {children}
      </EditBufferStateContext.Provider>
    </EditBufferActionsContext.Provider>
  )
}
