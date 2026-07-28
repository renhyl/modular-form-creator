import { Button } from '../design-system'
import {
  BarInner,
  BarText,
  BarTitle,
  BarWrapper,
  ErrorText,
  BarActions,
} from './UnsavedChangesBar.styles'

interface UnsavedChangesBarProps {
  isPending: boolean
  errorMessage?: string
  onSubmit(): void
  onDiscard(): void
}

/**
 * Sticky commit bar for a completed resource's buffered edits. It follows the
 * user across the resource's pages so the changes can always be submitted from
 * wherever they finished editing.
 */
export function UnsavedChangesBar({
  isPending,
  errorMessage,
  onSubmit,
  onDiscard,
}: UnsavedChangesBarProps) {
  return (
    <BarWrapper role="region" aria-label="Unsaved changes">
      <BarInner>
        <div>
          <BarTitle>You have unsaved changes</BarTitle>
          <BarText>
            Edits to a completed resource are kept in this session only and are lost
            on refresh until you submit them.
          </BarText>
          {errorMessage ? <ErrorText>{errorMessage}</ErrorText> : null}
        </div>
        <BarActions>
          <Button
            type="button"
            variant="secondary"
            onClick={onDiscard}
            disabled={isPending}
          >
            Discard
          </Button>
          <Button type="button" onClick={onSubmit} disabled={isPending}>
            {isPending ? 'Submitting…' : 'Submit changes'}
          </Button>
        </BarActions>
      </BarInner>
    </BarWrapper>
  )
}
