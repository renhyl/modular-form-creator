import styled from 'styled-components'

export const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`

export const SectionTitle = styled.h2`
  margin: 0;
  flex: 1;
  min-width: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const SectionText = styled.p`
  margin: 0;
  max-width: 68ch;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.92rem;
`
