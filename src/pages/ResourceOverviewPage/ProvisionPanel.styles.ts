import styled from 'styled-components'

export const PanelHint = styled.p`
  margin: 0;
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surfaceAlt};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.88rem;
`

export const PanelActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
