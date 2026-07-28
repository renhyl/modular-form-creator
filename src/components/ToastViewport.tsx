import { IconButton } from '../design-system'
import type { Toast } from '../state/toast.types'
import { Message, ToastCard, Viewport } from './ToastViewport.styles'

interface ToastViewportProps {
  toasts: Toast[]
  onDismiss(id: string): void
}

/** Renders the active toasts in a polite live region. */
export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <Viewport role="status" aria-live="polite">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} $tone={toast.tone}>
          <Message>{toast.message}</Message>
          {/* Same dismiss control the design system's Drawer uses. */}
          <IconButton
            type="button"
            variant="ghost"
            size="small"
            aria-label="Dismiss notification"
            onClick={() => onDismiss(toast.id)}
          >
            ✕
          </IconButton>
        </ToastCard>
      ))}
    </Viewport>
  )
}
