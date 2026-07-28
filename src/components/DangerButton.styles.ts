import styled from 'styled-components'
import { Button } from '../design-system'

/**
 * Destructive actions keep the design system's button geometry exactly — the
 * `secondary` padding, radius, border width, font — and differ only in colour.
 * Differentiating on shape instead would read as "less important" rather than
 * "riskier".
 *
 * The palette is the design system's own warning language, the same pairing its
 * `warning` Badge uses, so this adds no new colour to the product. The design
 * system ships no danger variant and must not be modified, so the tone is
 * applied here rather than forking the component.
 */
export const StyledDangerButton = styled(Button)`
  && {
    color: ${({ theme }) => theme.colors.warning};
    border-color: rgba(180, 71, 27, 0.35);
    background: rgba(180, 71, 27, 0.08);

    &:hover:not(:disabled) {
      color: ${({ theme }) => theme.colors.warning};
      border-color: ${({ theme }) => theme.colors.warning};
      background: rgba(180, 71, 27, 0.16);
    }
  }
`
