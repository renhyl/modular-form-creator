import styled from 'styled-components'

export const Notice = styled.aside`
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.accentSoft};
`

export const NoticeTitle = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const NoticeText = styled.p`
  margin: ${({ theme }) => `${theme.spacing.xs} 0 0`};
  max-width: 68ch;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.9rem;
`
