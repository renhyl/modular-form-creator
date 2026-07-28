import styled from 'styled-components'

export const List = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: minmax(140px, 220px) 1fr;
  gap: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.lg}`};

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xs};
  }
`

export const Term = styled.dt`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`

export const Value = styled.dd<{ $isEmpty: boolean }>`
  margin: 0;
  color: ${({ theme, $isEmpty }) =>
    $isEmpty ? theme.colors.inkMuted : theme.colors.inkStrong};
  font-style: ${({ $isEmpty }) => ($isEmpty ? 'italic' : 'normal')};
  overflow-wrap: anywhere;

  @media (max-width: 640px) {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
`
