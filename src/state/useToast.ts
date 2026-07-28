import { useContext } from 'react'
import { ToastContext } from './toastContext'
import type { ToastActions } from './toast.types'

export function useToast(): ToastActions {
  const actions = useContext(ToastContext)

  if (!actions) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  return actions
}
