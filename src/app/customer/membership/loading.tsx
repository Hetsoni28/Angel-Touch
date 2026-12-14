import { PortalSkeleton } from '@/components/organisms/PortalSkeleton'

// Shown the instant the link is tapped, while this screen's data loads.
export default function Loading() {
  return <PortalSkeleton variant="detail" />
}
