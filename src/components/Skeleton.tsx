import { SkeletonBlock } from './Skeleton.styles'

interface SkeletonProps {
  width?: string
  height?: string
  radius?: string
}

/** Placeholder block used while a query is loading for the first time. */
export function Skeleton({
  width = '100%',
  height = '16px',
  radius = '8px',
}: SkeletonProps) {
  return (
    <SkeletonBlock
      aria-hidden="true"
      $width={width}
      $height={height}
      $radius={radius}
    />
  )
}
