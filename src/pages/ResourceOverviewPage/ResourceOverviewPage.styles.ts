import styled from 'styled-components'

export const OverviewStack = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
`

export const ModulesGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
`
