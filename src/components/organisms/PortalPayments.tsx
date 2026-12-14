import { PortalMark } from '@/components/atoms/PortalArt'
import { BatwaArt } from '@/components/atoms/AdminArt'
import { inr } from '@/lib/portalFormat'

export interface PortalPaymentRow {
  id: string
  /** Payment reference, for support questions */
  reference: string
  item: string
  isMembership: boolean
  amount: number
  status: string
  date: string
}

const STATUS: Record<string, { label: string; tone: string }> = {
  succeeded: { label: 'Paid', tone: 'bg-[#e9f3e9] text-[#1e5f2e]' },
  failed: { label: 'Failed', tone: 'bg-red-100 text-red-700' },
  refunded: { label: 'Refunded', tone: 'bg-orange-100 text-orange-800' },
}

function Status({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: 'Pending', tone: 'bg-[#f6e7c8] text-[#5f4312]' }
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${s.tone}`}>{s.label}</span>
}

/** The customer's payments: a list on phones, a table from tablet up. */
export function PortalPayments({ rows }: { rows: PortalPaymentRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#c9d6c9] bg-white/60 px-5 py-10 text-center">
        <BatwaArt className="mx-auto mb-4 w-[108px]" />
        <p className="text-[16px] text-[#1e2228] font-medium">No payments yet</p>
        <p className="text-[13.5px] text-[#6b6e68] mt-1">When you pay for something, it will be listed here.</p>
      </div>
    )
  }

  return (
    <>
      <ul className="md:hidden rounded-2xl bg-white border border-[#dde7dd] divide-y divide-[#dde7dd]/80">
        {rows.map((r) => (
          <li key={r.id} className="flex gap-3 p-4">
            <span className="w-11 h-11 rounded-full bg-[#e9f3e9] flex items-center justify-center text-[#1e5f2e] shrink-0">
              <PortalMark name={r.isMembership ? 'lotus' : 'calendar'} className="w-[22px] h-[22px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] text-[#1e2228] font-semibold leading-snug">{r.item}</p>
                <p className="text-[15.5px] text-[#1e2228] font-semibold tabular shrink-0">{inr(r.amount)}</p>
              </div>
              <div className="flex items-center justify-between gap-3 mt-1.5">
                <p className="text-[12.5px] text-[#6b6e68] tabular">{r.date}</p>
                <Status status={r.status} />
              </div>
              <p className="mt-2 text-[11.5px] text-[#6b6e68] break-all">Ref: {r.reference}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden md:block bg-white border border-[#dde7dd] rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-[13.5px] text-[#5c5a58] min-w-[620px]">
          <thead className="text-[12px] font-semibold text-[#5c5a58] bg-[#faf8f2] border-b border-[#dde7dd]">
            <tr>
              {['Item', 'Amount', 'Status', 'Date', 'Reference'].map((h) => <th key={h} scope="col" className="px-5 py-3.5">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b last:border-b-0 border-[#dde7dd]">
                <td className="px-5 py-4 font-medium text-[#1e2228]">{r.item}</td>
                <td className="px-5 py-4 font-semibold text-[#1e2228] tabular">{inr(r.amount)}</td>
                <td className="px-5 py-4"><Status status={r.status} /></td>
                <td className="px-5 py-4 whitespace-nowrap tabular">{r.date}</td>
                <td className="px-5 py-4 text-[12px] break-all">{r.reference}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
