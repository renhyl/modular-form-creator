import type { ReactNode } from 'react'
import { Button, Drawer } from '../design-system'
import { DangerButton } from './DangerButton'
import { ErrorBanner } from './ErrorBanner'
import { ConfirmActions, ConfirmBody, ConfirmText } from './ConfirmDrawer.styles'

interface ConfirmDrawerProps {
  isOpen: boolean
  title: string
  description: ReactNode
  confirmLabel: string
  isPending?: boolean
  errorMessage?: string
  onConfirm(): void
  onClose(): void
}

/**
 * Confirmation prompt for irreversible actions. Content is rendered only while
 * open — the design-system drawer keeps its children mounted when closed, which
 * would otherwise leave controls reachable by keyboard behind the overlay.
 */
export function ConfirmDrawer({
  isOpen,
  title,
  description,
  confirmLabel,
  isPending = false,
  errorMessage,
  onConfirm,
  onClose,
}: ConfirmDrawerProps) {
  return (
    <Drawer title={title} isOpen={isOpen} onClose={onClose}>
      {isOpen ? (
        <ConfirmBody>
          <ConfirmText>{description}</ConfirmText>
          {errorMessage ? <ErrorBanner message={errorMessage} /> : null}
          <ConfirmActions>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </Button>
            {/* This drawer exists for irreversible actions, so the committing
                button carries the warning tone rather than the primary one. */}
            <DangerButton type="button" onClick={onConfirm} disabled={isPending}>
              {isPending ? 'Working…' : confirmLabel}
            </DangerButton>
          </ConfirmActions>
        </ConfirmBody>
      ) : null}
    </Drawer>
  )
}
