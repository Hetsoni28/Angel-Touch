import Link from 'next/link'
import { CalendarArt, MirrorCentredArt } from '@/components/atoms/PortalArt'
import { PortalNotice, portalButton } from '@/components/organisms/PortalNotice'
import { fmtDate, fmtWeekday } from '@/lib/portalFormat'

interface RecordingUnavailableAlertProps {
  title: string
  classDate?: string
}

/** The class exists, but there is nothing to watch: it is still to come, or the video isn't up yet. */
export function RecordingUnavailableAlert({ title, classDate }: RecordingUnavailableAlertProps) {
  const isFuture = classDate ? new Date(classDate) > new Date() : false

  return (
    <PortalNotice
      art={isFuture ? CalendarArt : MirrorCentredArt}
      title={isFuture ? 'This class is still to come' : 'Recording coming soon'}
      actions={
        <>
          <Link href="/customer/library" className={portalButton.solid}>See your library</Link>
          <Link href="/customer/classes" className={portalButton.quiet}>My classes</Link>
        </>
      }
    >
      {isFuture
        ? `“${title}” is on ${fmtWeekday(classDate!)}, ${fmtDate(classDate!)}. Its recording is added here after the class.`
        : `The recording of “${title}” isn't ready yet. You'll find it here once it has been added.`}
    </PortalNotice>
  )
}
