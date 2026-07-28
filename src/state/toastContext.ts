import { createContext } from 'react'
import type { ToastActions } from './toast.types'

/**
 * Only the actions are exposed through context. The toast list is passed
 * straight to the viewport as props, so showing a toast never re-renders the
 * components that trigger one.
 */
export const ToastContext = createContext<ToastActions | null>(null)
