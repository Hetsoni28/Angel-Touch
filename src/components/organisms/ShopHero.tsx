import type { ReactNode } from 'react'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { Awning, ShelfScene } from '@/components/atoms/ShelfScene'
import { Stage } from '@/components/atoms/Stage'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'

/** The words are painted on the board that hangs in front of the shelves. */
export function ShopHero({ title, h1, text, children }: {
  /** The last word is set in green italics */
  title: string
  h1: string
  text: string
  /** The buttons */
  children?: ReactNode
}) {
  return (
    <Stage className="at-drawn at-shop">
      <ShelfScene />
      <Awning />
      <div className="sh-board">
        <div className="flex justify-center -mb-5 sm:-mb-8">
          <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />
        </div>
        <p
          className="text-[2.3rem] sm:text-[3.1rem] xl:text-[3.5rem] font-medium text-[#1e2228] leading-[1.06]"
          style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em', textWrap: 'balance' }}
        >
          <AccentTitle text={title} />
        </p>
        <h1 className="mt-4 text-[16px] md:text-[17px] font-semibold text-[#1e2228] leading-[1.5]" style={{ fontFamily: 'var(--font-sans)' }}>
          {h1}
        </h1>
        <p className="mt-2 text-[16px] text-[#3d4440] leading-[1.6]" style={{ textWrap: 'balance' }}>{text}</p>
        {children && <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">{children}</div>}
      </div>
    </Stage>
  )
}
