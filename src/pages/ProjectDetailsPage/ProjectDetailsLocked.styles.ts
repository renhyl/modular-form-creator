import styled from 'styled-components'

export const LockedTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const LockedText = styled.p`
  margin: 0;
  max-width: 60ch;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.92rem;
`

export const LockedActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`
