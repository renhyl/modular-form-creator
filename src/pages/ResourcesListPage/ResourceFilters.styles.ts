import styled from 'styled-components'

export const FiltersBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

export const SearchField = styled.div`
  flex: 1 1 260px;
  min-width: 200px;
`

/**
 * Sized to the select's natural width. A native select draws its chevron
 * against the right border no matter what padding is applied, so stretching the
 * control wider than its longest option just opens a gap between the label text
 * and the arrow.
 */
/**
 * Basis matches the widest option's intrinsic width (~128px), so the control is
 * no wider than its content. Anything wider reopens a gap between the label and
 * the chevron, since the text is anchored left and the chevron right.
 */
export const SelectField = styled.div`
  flex: 0 1 132px;
  min-width: 120px;
`
