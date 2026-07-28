import type { ButtonProps } from '../design-system'
import { StyledDangerButton } from './DangerButton.styles'

/** Variant is fixed so destructive actions cannot drift from the shared geometry. */
type DangerButtonProps = Omit<ButtonProps, 'variant'>

/** Button for irreversible actions: same shape as its neighbours, warning colour. */
export function DangerButton(props: DangerButtonProps) {
  return <StyledDangerButton {...props} variant="secondary" />
}
