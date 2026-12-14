import { redirect } from 'next/navigation'

// The address is only known when someone opens it, so the header waits for it too
export const instant = false

export default function TreatmentDetailPage() {
  redirect('/treatments')
}
