import { PortalSkeleton } from '@/components/organisms/PortalSkeleton'

// Shown the instant a class is tapped, while its details load.
export default function Loading() {
  return <PortalSkeleton variant="detail" />
}
