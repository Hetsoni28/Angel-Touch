/**
 * Instant loading placeholders for the admin console. Each admin route has a
 * loading.tsx that renders one of these, so a click in the sidebar switches
 * screens immediately while the page's data loads.
 */

const Block = ({ className = '' }: { className?: string }) => (
  <div className={`bg-[#e9ece4] animate-pulse ${className}`} />
)

export function AdminSkeleton({ variant }: { variant: 'dashboard' | 'table' }) {
  return (
    <div className={`w-full mx-auto ${variant === 'dashboard' ? 'max-w-6xl' : 'max-w-7xl'}`} role="status" aria-live="polite" aria-label="Loading">
      <span className="sr-only">Loading…</span>

      {variant === 'dashboard' ? (
        <Block className="h-[134px] sm:h-[158px] w-full rounded-2xl mb-6" />
      ) : (
        <div className="flex items-center gap-4 sm:gap-5 mb-6 sm:mb-8">
          <Block className="h-[72px] w-[72px] sm:h-[92px] sm:w-[92px] shrink-0 rounded-2xl" />
          <div className="min-w-0 flex-1 space-y-3">
            <Block className="h-8 w-56 max-w-full rounded-md" />
            <Block className="h-4 w-80 max-w-full rounded" />
          </div>
        </div>
      )}

      {variant === 'dashboard' ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-12">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl bg-white border border-[#dde7dd] p-4 sm:p-6">
              <Block className="h-[84px] w-[84px] sm:h-[104px] sm:w-[104px] rounded-2xl mb-4" />
              <Block className="h-8 w-14 rounded" />
              <Block className="h-3.5 w-24 max-w-full rounded mt-3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#dde7dd] rounded-2xl overflow-hidden">
          <div className="bg-[#faf8f2] border-b border-[#dde7dd] p-4 flex gap-4">
            {['w-1/5', 'w-2/5', 'w-1/5', 'w-1/5'].map((w, i) => <Block key={i} className={`h-4 rounded ${w}`} />)}
          </div>
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <div key={r} className="p-4 border-b border-[#dde7dd] last:border-b-0 flex gap-4">
              {['w-1/5', 'w-2/5', 'w-1/5', 'w-1/5'].map((w, i) => <Block key={i} className={`h-5 rounded ${w}`} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
