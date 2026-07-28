import styled from 'styled-components'

export const Banner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid rgba(180, 71, 27, 0.35);
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(180, 71, 27, 0.08);
`

export const BannerTitle = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.warning};
`

export const BannerMessage = styled.p`
  margin: ${({ theme }) => `${theme.spacing.xs} 0 0`};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.92rem;
  overflow-wrap: anywhere;
`
