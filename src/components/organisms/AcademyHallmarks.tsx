import { CurtainArt, DiplomaArt, DiyaArt, LepArt, type Art } from '@/components/atoms/SalonArt'
import type { AcademyDrawing, AcademyPoint } from '@/lib/academyText'

const DRAWINGS: Record<AcademyDrawing, Art> = { bowl: LepArt, lamp: DiyaArt, diploma: DiplomaArt, curtain: CurtainArt }

/** What every course has in common. Sits inside the treatment room section. */
export function AcademyHallmarks({ points }: { points: AcademyPoint[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-9">
      {points.map((p) => {
        const Drawing = DRAWINGS[p.drawing] ?? LepArt
        return (
          <li key={p.title} className="at-tile flex gap-5">
            <Drawing className="w-[64px] shrink-0 self-start" />
            <div>
              <h3 className="text-[1.2rem] text-[#1e2228] leading-snug">{p.title}</h3>
              {p.text && <p className="mt-1.5 text-[15px] text-[#5c5a58] leading-[1.6]">{p.text}</p>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
