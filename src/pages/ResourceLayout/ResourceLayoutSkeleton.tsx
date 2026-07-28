import { Skeleton } from '../../components/Skeleton'
import { Card } from '../../design-system'
import { SkeletonGrid, SkeletonStack } from './ResourceLayoutSkeleton.styles'

/** Placeholder matching the overview layout while the resource loads. */
export function ResourceLayoutSkeleton() {
  return (
    <SkeletonStack>
      <Skeleton width="120px" height="14px" />
      <Skeleton width="320px" height="30px" />
      <Skeleton width="60%" height="14px" />
      <SkeletonGrid>
        <Card variant="elevated">
          <Skeleton width="50%" height="20px" />
          <Skeleton width="80%" />
          <Skeleton width="140px" height="38px" radius="999px" />
        </Card>
        <Card variant="elevated">
          <Skeleton width="50%" height="20px" />
          <Skeleton width="80%" />
          <Skeleton width="140px" height="38px" radius="999px" />
        </Card>
      </SkeletonGrid>
    </SkeletonStack>
  )
}
