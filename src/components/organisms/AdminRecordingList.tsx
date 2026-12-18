import { MirrorCentredArt } from '@/components/atoms/PortalArt'
import { fmtDate } from '@/lib/portalFormat'
import { youTubeLink } from '@/utils/youtube'
import { AdminRecordingForm } from './AdminRecordingForm'

export type AdminRecording = {
  id: string
  title: string
  date?: string
  isPast: boolean
  videoId?: string
  eligible: number
  individual: number
  members: number
}

/** One card per class: who can watch it, and the box for its private video link. */
export function AdminRecordingList({ items, ready }: { items: AdminRecording[]; ready: boolean }) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-[#dde7dd] flex flex-col items-center px-6 py-12 text-center">
        <MirrorCentredArt className="w-[112px] mb-4" />
        <p className="text-[15px] text-[#1e2228] font-medium">No classes yet.</p>
        <p className="text-[14px] text-[#5c5a58] mt-1">Add a class in Sanity Studio and it will appear here.</p>
      </div>
    )
  }

  return (
    <ul className="at-admin-stagger grid gap-4">
      {items.map((item) => (
        <li key={item.id} className="rounded-2xl bg-white border border-[#dde7dd] p-4 sm:p-6 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-5 lg:gap-10">
          <div className="min-w-0">
            <span className={`inline-block rounded-full px-2.5 py-1 text-[12px] font-semibold mb-2 ${item.videoId ? 'bg-[#e9f3e9] text-[#1e5f2e]' : 'bg-[#faf1de] text-[#6d4c12]'}`}>
              {item.videoId ? 'Recording added' : item.isPast ? 'No recording yet' : 'Upcoming class'}
            </span>
            <h2 className="text-[1.15rem] leading-snug text-[#1e2228] break-words" style={{ fontFamily: 'var(--font-heading)' }}>{item.title}</h2>
            {item.date && <p className="text-[13px] text-[#5c5a58] mt-1">{fmtDate(item.date)}</p>}
            <dl className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-[13px]">
              {[
                ['Can watch', item.eligible],
                ['Joined the class', item.individual],
                ['Active members', item.members],
              ].map(([name, value]) => (
                <div key={name}>
                  <dt className="text-[#5c5a58]">{name}</dt>
                  <dd className="text-[1.05rem] font-semibold text-[#1e2228] tabular">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {ready && <AdminRecordingForm classId={item.id} title={item.title} savedLink={item.videoId ? youTubeLink(item.videoId) : ''} />}
        </li>
      ))}
    </ul>
  )
}
