export type ToastTone = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  tone: ToastTone
  message: string
}

export interface ToastActions {
  showToast(tone: ToastTone, message: string): void
  dismissToast(id: string): void
}
