import styled from 'styled-components'

export const DrawerForm = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
`

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.sm};
`
