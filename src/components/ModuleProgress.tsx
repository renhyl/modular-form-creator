import {
  Bar,
  CompactCount,
  Fill,
  ProgressLabel,
  Wrapper,
  type ProgressLayout,
} from './ModuleProgress.styles'

const TOTAL_MODULES = 2

interface ModuleProgressProps {
  completedCount: number
  /**
   * `compact` pairs the bar with a `1/2` readout for table cells; `stacked`
   * puts the full sentence above a full-width bar where there is room.
   */
  layout?: ProgressLayout
}

/**
 * Progress across the two-module workflow. The visible text is a count rather
 * than a percentage: with two modules a percentage can only read 0/50/100 and
 * hides the denominator, while `role="progressbar"` already exposes the
 * proportion to assistive technology.
 */
export function ModuleProgress({
  completedCount,
  layout = 'stacked',
}: ModuleProgressProps) {
  const label = `${completedCount} of ${TOTAL_MODULES} modules complete`

  return (
    <Wrapper $layout={layout}>
      {/* The bar carries the accessible name, so the visible duplicates are
          hidden to avoid announcing the same thing twice. */}
      {layout === 'stacked' ? (
        <ProgressLabel aria-hidden="true">{label}</ProgressLabel>
      ) : null}
      <Bar
        $layout={layout}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={TOTAL_MODULES}
        aria-valuenow={completedCount}
        aria-label={label}
      >
        <Fill $ratio={completedCount / TOTAL_MODULES} />
      </Bar>
      {layout === 'compact' ? (
        <CompactCount aria-hidden="true">
          {completedCount}/{TOTAL_MODULES}
        </CompactCount>
      ) : null}
    </Wrapper>
  )
}
