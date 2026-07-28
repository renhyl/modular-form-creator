import styled, { css } from 'styled-components'

export type ProgressLayout = 'stacked' | 'compact'

export const Wrapper = styled.div<{ $layout: ProgressLayout }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  ${({ $layout }) =>
    $layout === 'stacked' &&
    css`
      flex-direction: column;
      align-items: stretch;
      gap: ${({ theme }) => theme.spacing.xs};
      /* Capped so a two-step bar does not stretch across a wide summary column
         and start reading as a horizontal rule. */
      max-width: 260px;
    `}
`

export const Bar = styled.div<{ $layout: ProgressLayout }>`
  height: 6px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.border};
  overflow: hidden;

  ${({ $layout }) =>
    $layout === 'compact'
      ? css`
          width: 56px;
          flex: none;
        `
      : css`
          width: 100%;
        `}
`

export const Fill = styled.div<{ $ratio: number }>`
  height: 100%;
  width: ${({ $ratio }) => `${Math.round($ratio * 100)}%`};
  border-radius: inherit;
  background: ${({ theme, $ratio }) =>
    $ratio >= 1 ? theme.colors.success : theme.colors.primary};
  transition: width 0.25s ease;
`

/** Full sentence, used where there is room for it. */
export const ProgressLabel = styled.span`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.82rem;
`

/** Numeric readout for table cells. Tabular figures keep the column steady. */
export const CompactCount = styled.span`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`
