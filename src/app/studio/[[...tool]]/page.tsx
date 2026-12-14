export { metadata, viewport } from 'next-sanity/studio'

import { Studio } from './Studio'

// The address is only known when someone opens it, so the header waits for it too
export const instant = false

export default function StudioPage() {
  return <Studio />
}
