import styled from 'styled-components'
import { Select } from '../design-system'

/** Chevron drawn as a background image so its position is ours to control. */
function chevron(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5 6 6.5l5-5" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/**
 * The design system renders a native select, so the browser draws the dropdown
 * arrow itself — pinned to the right border, at a size and offset that differ
 * between browsers and platforms, and unmovable by padding. That left a gap
 * between the label text and the arrow that no amount of width or padding
 * tuning could close, because the text is anchored left and the arrow right.
 *
 * Turning the native arrow off and painting our own puts it at a fixed offset,
 * identical in every browser, with the right padding sized to sit the text a
 * deliberate distance from it. Applied to every select in the app so all of
 * them keep identical metrics.
 *
 * Only the unlocked padding is touched; the design system uses 62px in its
 * locked state to clear the lock icon, and no select in this app is locked.
 */
export const StyledAppSelect = styled(Select)`
  && {
    appearance: none;
    background-image: ${({ theme }) => chevron(theme.colors.inkStrong)};
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 12px 8px;

    /* 12px edge inset + 12px chevron + 8px breathing room before the text. */
    padding-right: 32px;

    /* Vertical padding is left at the design system's 12px. Dropping the native
       appearance also drops the select's taller intrinsic content box, so it now
       matches a text input's height without any correction. */
  }
`
