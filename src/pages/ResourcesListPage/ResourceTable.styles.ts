import styled from 'styled-components'

export const TableWrapper = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surface};
  overflow-x: auto;
`

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
`

export const HeadCell = styled.th`
  text-align: left;
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`

export const Row = styled.tr`
  &:not(:last-child) > td {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  &:hover > td {
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
`

export const Cell = styled.td`
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  color: ${({ theme }) => theme.colors.ink};
  vertical-align: middle;
`

export const NameCell = styled(Cell)`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkStrong};
  max-width: 320px;
  overflow-wrap: anywhere;
`

export const ActionsCell = styled(Cell)`
  text-align: right;
  white-space: nowrap;
`

export const ActionGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`

/** Names the actions column for assistive technology without showing a header. */
export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`
