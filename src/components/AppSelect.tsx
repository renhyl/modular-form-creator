import type { SelectProps } from '../design-system'
import { StyledAppSelect } from './AppSelect.styles'

/** Design-system select with the dead right padding trimmed. See the styles file. */
export function AppSelect(props: SelectProps) {
  return <StyledAppSelect {...props} />
}
