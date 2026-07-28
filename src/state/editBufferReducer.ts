import type {
  EditBufferAction,
  EditBufferState,
  ResourceEditBuffer,
} from './editBuffer.types'

export const initialEditBufferState: EditBufferState = {}

function isEmptyBuffer(buffer: ResourceEditBuffer): boolean {
  return buffer.basicInfo === undefined && buffer.projectDetails === undefined
}

function withoutResource(
  state: EditBufferState,
  resourceId: string,
): EditBufferState {
  const next = { ...state }
  delete next[resourceId]
  return next
}

/**
 * Empty buffers are dropped rather than kept as `{}`, so "does this resource
 * have unsaved changes?" stays a simple presence check.
 */
export function editBufferReducer(
  state: EditBufferState,
  action: EditBufferAction,
): EditBufferState {
  switch (action.type) {
    case 'setDraft': {
      const current = state[action.resourceId]
      return {
        ...state,
        [action.resourceId]: { ...current, ...action.draft },
      }
    }

    case 'clearDraft': {
      const current = state[action.resourceId]
      if (!current || current[action.module] === undefined) {
        return state
      }

      const next: ResourceEditBuffer = { ...current }
      delete next[action.module]

      return isEmptyBuffer(next)
        ? withoutResource(state, action.resourceId)
        : { ...state, [action.resourceId]: next }
    }

    case 'clearBuffer':
      return state[action.resourceId]
        ? withoutResource(state, action.resourceId)
        : state
  }
}
