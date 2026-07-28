import styled from 'styled-components'

export const SkeletonStack = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
`

export const SkeletonGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.lg};
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
`
