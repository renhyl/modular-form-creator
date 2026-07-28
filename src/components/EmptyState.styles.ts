import styled from 'styled-components'

export const EmptyWrapper = styled.div`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.lg}`};
  text-align: center;
`

export const Glyph = styled.span`
  font-size: 2rem;
`

export const EmptyTitle = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const EmptyDescription = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  max-width: 46ch;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.92rem;
`
