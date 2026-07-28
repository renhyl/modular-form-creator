import { createContext } from 'react'
import type { EditBufferActions, EditBufferState } from './editBuffer.types'

/**
 * State and actions are separate contexts so components that only dispatch
 * (the module forms) do not re-render when an unrelated buffer entry changes.
 */
export const EditBufferStateContext = createContext<EditBufferState | null>(null)

export const EditBufferActionsContext = createContext<EditBufferActions | null>(null)
