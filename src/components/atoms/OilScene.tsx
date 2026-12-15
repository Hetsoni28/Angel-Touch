import { leaf, stem, weave } from '@/lib/pen'

/*
 * How a herbal oil is made, as one run from top to bottom: dried herbs, the grinding
 * stone, the pan on its clay stove, the muslin, the bottles. A phone films it, as the
 * classes are taught live. Colours: .at-workbench in globals.css. Decoration only.
 */

const THIN = 1.3

/** Herbs drying upside down on the line. */
function Bundle({ x, y, kind, d }: { x: number; y: number; kind: 0 | 1 | 2; d: number }) {
  const stems = [-26, -9, 9, 26].map((v, i) => stem(0, 14, v * 0.5, 46, v * 1.15, kind === 1 ? 96 : 84 + (i % 2) * 10))
  const on = kind === 1 ? [] : stems.flatMap((s, i) => [0.42, 0.66, 0.9].flatMap((t) => [leaf(s.at(t, 42), kind ? 20 : 24, kind ? 5 : 8), leaf(s.at(t, -42), kind ? 20 : 24, kind ? 5 : 8)].slice(i % 2 && t < 0.5 ? 1 : 0)))
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="gd-hang" style={{ animationDelay: `${d}s` }}>
        <path d="M0 -4V14" strokeWidth={THIN} />
        <path d={stems.map((s) => s.d).join('') + 'M-5 0L0 14L6 1M-9 3L0 14L10 4'} />
        {on.map((l) => <path key={l.d} d={l.d} fill="var(--leaf)" strokeWidth={THIN} />)}
        {kind === 1 && stems.map((s) => {
          const e = s.at(1)
          return (
            <g key={s.d} transform={`translate(${e.x} ${e.y}) rotate(${e.a - 90})`}>
              <path d="M0 0C-16 4 -18 20 -10 30C-6 24 -3 24 0 31C4 24 7 24 11 29C18 19 15 4 0 0Z" fill="var(--bloom)" strokeWidth={THIN} />
              <path d="M0 4V22M-6 8L-7 20M6 8L7 20" strokeWidth="1" />
            </g>
          )
        })}
        <path d="M-8 13C-4 9 4 9 8 13C5 18 -5 18 -8 13Z" fill="var(--oil)" strokeWidth={THIN} />
      </g>
    </g>
  )
}

/** A bottle on the rail: waiting, under the muslin, or full. */
function Bottle({ x, state }: { x: number; state: 'empty' | 'filling' | 'full' }) {
  const glass = 'M-25 0V-52C-25 -62 -11 -64 -11 -74V-86H11V-74C11 -64 25 -62 25 -52V0C25 3 23 4 20 4H-20C-23 4 -25 3 -25 0Z'
  return (
    <g transform={`translate(${x} 704)`}>
      <path d={glass} fill="var(--glass)" />
      {state !== 'empty' && <g clipPath="url(#oil-level)"><g className={state === 'filling' ? 'ol-fill' : undefined}><path d="M-25 4V-58H25V4Z" fill="var(--oil)" stroke="none" /></g></g>}
      <path d={glass} />
      <path d="M-13 -88H13V-81H-13Z" fill="var(--glass)" />
      <path d="M-18 -42V-10" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
      {state === 'full' && (
        <>
          <path d="M-15 -42H15V-12H-15Z" fill="var(--paper)" strokeWidth={THIN} />
          <path d="M0 -38C-8 -32 -8 -24 0 -18C8 -24 8 -32 0 -38ZM0 -34V-15" fill="var(--leaf)" strokeWidth="1.1" />
        </>
      )}
    </g>
  )
}

export function OilScene() {
  return (
    <svg viewBox="0 0 760 760" className="ol-scene" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <clipPath id="oil-level"><path d="M-25 0V-52C-25 -62 -11 -64 -11 -74H11C11 -64 25 -62 25 -52V0C25 3 23 4 20 4H-20C-23 4 -25 3 -25 0Z" /></clipPath>
        <radialGradient id="ol-heat"><stop offset="0" stopColor="#f3b45c" stopOpacity="0.5" /><stop offset="1" stopColor="#f3b45c" stopOpacity="0" /></radialGradient>
      </defs>

      {/* the drying line */}
      <path d="M-1000 -30C-640 60 -300 -16 -40 34C120 58 330 60 520 30S720 8 800 22S1100 40 1500 10" />
      <Bundle x={62} y={46} kind={0} d={-1} />
      <Bundle x={170} y={53} kind={2} d={-2.6} />
      <Bundle x={284} y={52} kind={0} d={-0.5} />
      <Bundle x={404} y={43} kind={1} d={-3.4} />
      {[[158, 0], [176, 1.7], [188, 3.1]].map(([x, d], i) => (
        <g key={x} transform={`translate(${x} 176)`}><path className="ol-fall" style={{ animationDelay: `${d}s` }} d="M0 0C-7 -6 -7 -14 0 -20C7 -14 7 -6 0 0Z" fill={i === 1 ? 'var(--bloom)' : 'var(--leaf)'} strokeWidth="1.2" /></g>
      ))}

      {/* 1: the stone, turned by its own pestle */}
      <path d="M26 356H322V370H26Z" fill="var(--wood)" />
      <path d="M58 370V392C58 400 66 404 76 404M290 370V392C290 400 282 404 272 404" />
      <g className="ol-grind"><path d="M180 164C187 160 196 164 195 173L184 286L162 283Z" fill="var(--stone)" /><path d="M177 186L192 188M176 198L190 200" strokeWidth={THIN} /></g>
      <path d="M78 238H268C266 286 244 308 214 316L222 342H232V356H114V342H124L132 316C102 308 80 286 78 238Z" fill="var(--stone)" />
      <path d="M68 226H278V242H68Z" fill="var(--stone)" />
      <path d="M96 262C128 276 218 276 250 262M122 342H224" strokeWidth={THIN} />
      <path d="M150 284C142 294 144 304 152 308C158 302 158 292 150 284ZM173 286C165 296 167 306 175 310C181 304 181 294 173 286ZM196 284C188 294 190 304 198 308C204 302 204 292 196 284Z" strokeWidth={THIN} />
      <path d="M252 284L296 300L292 312L242 300Z" fill="var(--wood)" />

      {/* along the bamboo, into the pan */}
      <path d="M286 296L470 338L468 350L283 309Z" fill="var(--wood)" />
      <path d="M340 309l-3 12M402 323l-3 12" strokeWidth={THIN} />
      <path d="M300 312L306 372M312 372H300" strokeWidth={THIN} opacity="0" />
      <path className="ol-run" pathLength={100} d="M262 292L470 341C480 344 486 352 487 372" stroke="var(--oil)" strokeWidth="5" />

      {/* 2: the pan on a clay stove */}
      <circle className="gd-glow" cx="582" cy="486" r="120" fill="url(#ol-heat)" stroke="none" />
      <path d="M452 544H736V558H452Z" fill="var(--wood)" />
      <path d="M484 558V580C484 588 492 592 502 592M704 558V580C704 588 696 592 686 592" />
      <path className="ol-steam" d="M540 342C528 326 552 314 540 296C530 282 546 272 541 258M584 336C570 318 598 304 584 284C572 268 592 256 586 238M628 342C616 326 640 314 628 296C618 282 634 272 629 258" strokeWidth="2.4" />
      <path d="M508 452H656L668 544H496Z" fill="var(--clay)" />
      <path d="M552 544V504C552 486 612 486 612 504V544Z" fill="var(--deep)" />
      <path className="ol-flame" d="M582 542C562 530 564 512 576 500C576 510 582 510 582 498C590 506 602 526 582 542Z" fill="var(--oil)" stroke="none" />
      <path d="M512 470C560 478 606 478 654 470" strokeWidth={THIN} />
      <path d="M472 376H692C688 424 644 454 582 454S476 424 472 376Z" fill="var(--brass)" />
      <ellipse cx="582" cy="376" rx="110" ry="17" fill="var(--oil)" />
      <path className="ol-simmer" d="M528 376c5 -5 11 -5 15 0M570 382c5 -5 11 -5 15 0M612 374c5 -5 11 -5 15 0M592 368c4 -4 8 -4 12 0" strokeWidth={THIN} />
      <path d="M470 374C456 364 446 372 452 386C456 394 466 396 474 392M694 374C708 364 718 372 712 386C708 394 698 396 690 392" />
      <path d="M492 408C530 426 634 426 672 408" strokeWidth={THIN} />
      <g className="ol-stir"><path d="M620 374L668 256C672 248 684 252 681 261L634 378C630 388 616 384 620 374Z" fill="var(--wood)" /></g>

      {/* out of the pan, down to the muslin */}
      <path d="M486 428L470 438L468 450L492 442" fill="var(--brass)" />
      <path d="M478 446L318 498L314 486L474 434Z" fill="var(--wood)" />
      <path d="M430 450l4 11M370 469l4 11" strokeWidth={THIN} />
      <path className="ol-run" pathLength={100} style={{ animationDelay: '-0.7s' }} d="M486 436L312 490C302 494 296 500 294 514" stroke="var(--oil)" strokeWidth="5" />

      {/* 3: the muslin in its ring */}
      <path d="M392 718V500M392 508H352" strokeWidth="4" />
      <path d="M384 500H400V494H384Z" fill="var(--brass)" strokeWidth={THIN} />
      <path d="M222 508C232 548 262 584 285 602C308 584 342 548 352 508Z" fill="var(--paper)" />
      <path d="M232 518C250 526 322 526 342 518C328 556 304 582 285 598C266 582 244 556 232 518Z" fill="var(--oil)" fillOpacity="0.45" stroke="none" />
      <ellipse cx="287" cy="508" rx="65" ry="10" fill="var(--paper)" />
      <ellipse cx="287" cy="509" rx="48" ry="6" fill="var(--oil)" stroke="none" />
      <path d="M246 522C256 552 270 576 284 594M328 522C318 552 302 576 287 594M287 524V590M222 508C212 516 212 530 218 540M352 508C362 518 360 530 354 540" strokeWidth={THIN} />
      <path className="ol-drip" d="M285 606C289 612 291 615 291 618C291 622 288.500 624 285 624S279 622 279 618C279 615 281 612 285 606Z" fill="var(--oil)" stroke="none" />

      {/* 4: the bottles, along a wooden rail into the box */}
      <g className="ol-rail">
        {([[105, 'empty'], [195, 'empty'], [285, 'filling'], [375, 'full'], [465, 'full'], [555, 'full']] as const).map(([x, s]) => <Bottle key={x} x={x} state={s} />)}
      </g>
      <path d="M-20 708H1500V722H-20Z" fill="var(--wood)" />
      <path d="M-20 750H1500" strokeWidth={THIN} />
      <path d={Array.from({ length: 26 }, (_, i) => `M${16 + i * 56} 722a9 9 0 1 0 .1 0`).join('')} fill="var(--wood)" strokeWidth={THIN} transform="translate(0 2)" />
      {/* the basket they come from, the box they go to */}
      <path d="M40 596H168L156 708H52Z" fill="var(--basket)" />
      <path d="M34 588H174V600H34Z" fill="var(--basket)" />
      <path d={weave((y) => 43 + (y - 600) * 0.1, (y) => 165 - (y - 600) * 0.1, 611, 700)} strokeWidth={THIN} />
      <path d="M590 600H700V708H590Z" fill="var(--wood)" />
      <path d="M590 634H700M590 671H700M600 600V708M690 600V708" strokeWidth={THIN} />
      <path d="M645 640C634 646 633 658 645 666C657 658 656 646 645 640ZM645 644V669" fill="var(--leaf)" strokeWidth={THIN} />

      {/* filming it */}
      <g transform="translate(732 560)">
        <path d="M0 64L-16 148M0 64L16 148M0 64V142M-5 54H5V66H-5Z" />
        <path d="M-20 -22H20C23 -22 25 -20 25 -17V51C25 54 23 56 20 56H-20C-23 56 -25 54 -25 51V-17C-25 -20 -23 -22 -20 -22Z" fill="var(--deep)" />
        <path d="M-19 -14H19V46H-19Z" fill="var(--glass)" strokeWidth={THIN} />
        <path d="M-12 32C-11 22 11 22 12 32ZM-9 10H9C8 19 5 22 0 22S-8 19 -9 10Z" fill="var(--brass)" strokeWidth={THIN} />
        <path d="M-4 8C-7 4 -1 1 -4 -3M4 8C1 4 7 1 4 -3" strokeWidth="1.1" />
        <circle className="ol-rec" cx="13" cy="-8" r="3.4" fill="#e5673f" stroke="none" />
      </g>

      <g className="ol-words"><text x="174" y="402" textAnchor="middle">Grind</text><text x="486" y="534" textAnchor="end">Warm</text><text x="206" y="490" textAnchor="end">Strain</text><text x="420" y="604">Fill</text></g>
    </svg>
  )
}
