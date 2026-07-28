import styled from 'styled-components'

export const BarWrapper = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 25;
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => `${theme.spacing.md} 0`};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

export const BarInner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.accentSoft};
  box-shadow: ${({ theme }) => theme.shadows.card};
`

export const BarTitle = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const BarText = styled.p`
  margin: ${({ theme }) => `${theme.spacing.xs} 0 0`};
  max-width: 62ch;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.88rem;
`

export const ErrorText = styled.p`
  margin: ${({ theme }) => `${theme.spacing.sm} 0 0`};
  color: ${({ theme }) => theme.colors.warning};
  font-size: 0.88rem;
  overflow-wrap: anywhere;
`

export const BarActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
