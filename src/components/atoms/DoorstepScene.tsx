/*
 * The studio's doorstep on an Ahmedabad street, in the same line as SalonArt: a
 * toran over the door, a jali after the city's own, an auto that stops outside. Colours come from the sky (.at-doorstep in globals.css): day, dusk or night.
 * The door stands open while the studio is open. Decoration only.
 */

const THIN = 1.4
const r = (n: number) => Math.round(n * 10) / 10

/** Cusped arch, as on a jharokha: x, spring line and foot. */
const cusp = (x: number, w: number, top: number, foot: number) => {
  const h = w / 2
  return `M${x} ${foot}V${top + h * 0.95}C${x} ${top + h * 0.62} ${x + w * 0.1} ${top + h * 0.6} ${x + w * 0.13} ${top + h * 0.5}C${x + w * 0.16} ${top + h * 0.26} ${x + w * 0.3} ${top + h * 0.3} ${x + w * 0.34} ${top + h * 0.2}C${x + w * 0.4} ${top + h * 0.1} ${x + w * 0.47} ${top + h * 0.12} ${x + h} ${top - h * 0.12}C${x + w * 0.53} ${top + h * 0.12} ${x + w * 0.6} ${top + h * 0.1} ${x + w * 0.66} ${top + h * 0.2}C${x + w * 0.7} ${top + h * 0.3} ${x + w * 0.84} ${top + h * 0.26} ${x + w * 0.87} ${top + h * 0.5}C${x + w * 0.9} ${top + h * 0.6} ${x + w} ${top + h * 0.62} ${x + w} ${top + h * 0.95}V${foot}Z`
}

/* ── Far away: the old city ─────────────────────────────────────────────────── */
const ROOFS: [x: number, w: number, h: number][] = [
  [-20, 90, 70], [66, 64, 112], [128, 100, 84], [300, 78, 96], [376, 58, 134], [432, 112, 78], [540, 96, 104], [780, 96, 126], [874, 120, 88], [1500, 120, 110],
]

function FarCity() {
  const dome = (x: number, y: number, s: number) => `M${x - 26 * s} ${y}C${x - 30 * s} ${y - 24 * s} ${x - 12 * s} ${y - 36 * s} ${x} ${y - 48 * s}C${x + 12 * s} ${y - 36 * s} ${x + 30 * s} ${y - 24 * s} ${x + 26 * s} ${y}Z`
  const minaret = (x: number) => `M${x - 7} 620V452H${x - 10}V444H${x - 6}V404H${x - 9}V397H${x - 5}V372C${x - 5} 364 ${x} 360 ${x} 352C${x} 360 ${x + 5} 364 ${x + 5} 372V397H${x + 9}V404H${x + 6}V444H${x + 10}V452H${x + 7}V620Z`
  return (
    <g fill="var(--far)" stroke="none">
      {ROOFS.map(([x, w, h]) => <path key={x} d={`M${x} 620V${620 - h}H${x + w}V620Z`} />)}
      <path d={`${dome(250, 520, 1)}M222 620V518H278V620ZM${dome(208, 548, 0.6).slice(1)}${dome(292, 548, 0.6)}M190 620V546H310V620Z`} />
      <path d={minaret(672) + minaret(736)} />
      <path d="M640 620V556H672V536C672 508 688 500 704 486C720 500 736 508 736 536V556H768V620Z" />
      <g fill="var(--far-window)">
        {ROOFS.flatMap(([x, w, h]) => {
          const n = Math.max(2, Math.floor(w / 26))
          return Array.from({ length: n }, (_, i) => <path key={`${x}-${i}`} d={`M${r(x + (w / n) * (i + 0.5) - 4)} ${620 - h + 20}h8v13h-8z${h > 90 ? `M${r(x + (w / n) * (i + 0.5) - 4)} ${620 - h + 48}h8v13h-8z` : ''}`} />)
        })}
      </g>
    </g>
  )
}

/* ── Sky ────────────────────────────────────────────────────────────────────── */
const STARS = [[90, 60], [210, 130], [330, 48], [470, 96], [610, 40], [742, 150], [850, 70], [980, 130], [1100, 44], [1240, 108], [1390, 60], [1500, 150], [1560, 40], [150, 220], [680, 230], [920, 220]]

/* ── The door ───────────────────────────────────────────────────────────────── */
/** The jali over the door: one tree whose branches curl, after Sidi Saiyyed's window. */
function Jali() {
  const side = (
    <>
      <path d="M0 58C-2 44 -1 30 0 12M0 46C-14 44 -22 36 -24 26C-26 18 -18 14 -15 20C-13 25 -18 28 -21 25M0 50C-20 52 -38 46 -44 36C-48 28 -40 23 -36 29C-34 34 -39 37 -42 34M0 32C-8 28 -12 22 -11 14C-10 8 -4 9 -5 14M0 55C-22 59 -44 57 -55 50C-60 46 -55 41 -51 45" />
      <path d="M-30 45C-33 41 -32 37 -28 36M-12 41C-10 37 -8 36 -5 37M-9 26C-13 27 -16 26 -17 23" />
    </>
  )
  return (
    <g transform="translate(1245 493)" strokeWidth={THIN}>
      {side}
      <g transform="scale(-1 1)">{side}</g>
      <path d="M0 12C-4 7 -3 2 0 -2C3 2 4 7 0 12Z" fill="var(--gold)" />
    </g>
  )
}

const DOOR_HALF = 'M0 0H62V108H0Z'
const panels = (x: number) => `M${x + 8} 10H${x + 54}V46H${x + 8}ZM${x + 8} 56H${x + 54}V98H${x + 8}ZM${x + 14} 16H${x + 48}V40H${x + 14}ZM${x + 14} 62H${x + 48}V92H${x + 14}Z`

/** Mango leaves and marigolds on a thread across the doorway. */
function Toran() {
  const sag = (t: number) => 538 + 26 * 4 * t * (1 - t) * 0.55
  const at = Array.from({ length: 13 }, (_, i) => i / 12)
  return (
    <g>
      <path d={`M1168 538${at.map((t) => `L${r(1168 + 154 * t)} ${r(sag(t))}`).join('')}`} />
      {at.map((t, i) => (
        <g key={i} transform={`translate(${r(1168 + 154 * t)} ${r(sag(t))})`}>
          {i % 2 === 0 ? (
            <g className="ds-hang" style={{ animationDelay: `${-i * 0.37}s` }}>
              <path d="M0 1C-7 9 -7 20 0 31C7 20 7 9 0 1Z" fill="var(--leaf)" strokeWidth={THIN} />
              <path d="M0 4V26" strokeWidth="1" />
            </g>
          ) : (
            <g className="ds-hang" style={{ animationDelay: `${-i * 0.37}s` }}>
              <circle cy="5" r="5.6" fill="var(--gold)" strokeWidth={THIN} />
              <circle cy="15" r="4.6" fill="var(--gold)" strokeWidth={THIN} />
              <path d="M-2.6 4.4C-1 2.6 1 2.6 2.6 4.4M-2 14.6C-.8 13 .8 13 2 14.6" strokeWidth="1" />
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

/* ── The building ───────────────────────────────────────────────────────────── */
function Studio() {
  const merlons = Array.from({ length: 20 }, (_, i) => 984 + i * 26)
  const brackets = [978, 1046, 1114, 1182, 1250, 1318, 1386, 1454]
  return (
    <g>
      <path d="M980 250H1500V662H980Z" fill="var(--paper)" />
      {/* parapet */}
      <path d={merlons.map((x) => `M${x} 238C${x} 226 ${x + 5} 222 ${x + 10} 214C${x + 15} 222 ${x + 20} 226 ${x + 20} 238Z`).join('')} fill="var(--paper)" strokeWidth={THIN} />
      <path d="M968 238H1512V252H968Z" fill="var(--tint)" />

      {/* upper floor: two windows and the jharokha */}
      {[1018, 1404].map((x) => (
        <g key={x}>
          <path d={cusp(x, 62, 292, 378)} fill="var(--window)" />
          <path d={`M${x + 31} 292V378M${x} 340H${x + 62}`} strokeWidth={THIN} />
          <path d={`M${x - 8} 378H${x + 70}V386H${x - 8}Z`} fill="var(--gold)" />
        </g>
      ))}
      <path d="M1126 290C1150 262 1200 256 1245 256C1290 256 1340 262 1364 290Z" fill="var(--tint)" />
      <path d="M1245 256V246M1200 262C1196 272 1194 280 1194 290M1290 262C1294 272 1296 280 1296 290M1160 271C1153 278 1150 284 1148 290M1330 271C1337 278 1340 284 1342 290" strokeWidth={THIN} />
      <circle cx="1245" cy="242" r="4.5" fill="var(--gold)" />
      <path d="M1136 290H1354V378H1136Z" fill="var(--paper)" />
      {[1144, 1212, 1280].map((x) => <path key={x} d={cusp(x, 66, 304, 364)} fill="var(--window)" />)}
      <path d="M1128 352H1362V386H1128Z" fill="var(--paper)" />
      <path d={Array.from({ length: 15 }, (_, i) => `M${1136 + i * 15} 352C${1130 + i * 15} 362 ${1142 + i * 15} 372 ${1136 + i * 15} 386`).join('')} strokeWidth={THIN} />
      {/* chhajja on brackets */}
      <path d={brackets.map((x) => `M${x} 408H${x + 40}C${x + 30} 412 ${x + 24} 420 ${x + 20} 432C${x + 16} 420 ${x + 10} 412 ${x} 408Z`).join('')} fill="var(--tint)" strokeWidth={THIN} />
      <path d="M952 396H1528L1518 410H962Z" fill="var(--paper)" />
      <path d="M958 402H1522" strokeWidth={THIN} />

      {/* plants hanging off the balcony */}
      {[[1152, 0], [1338, -2.6]].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 384)`}>
          <g className="ds-hang" style={{ animationDelay: `${d}s`, animationDuration: '5.5s' }}>
            <path d="M-12 0C-16 10 -10 16 -14 26M-4 0C-6 14 2 18 -3 34M5 0C10 10 4 18 9 28M13 0C16 8 12 14 16 20" stroke="var(--leaf-line)" />
            <path d="M-14 26c-5 -2 -6 -8 -1 -10c4 3 5 7 1 10M-3 34c-6 -2 -7 -9 -1 -12c5 3 6 9 1 12M9 28c-5 -3 -5 -8 0 -11c5 3 5 8 0 11M16 20c-4 -2 -5 -7 0 -9c4 2 4 7 0 9" fill="var(--leaf)" strokeWidth="1" />
          </g>
        </g>
      ))}

      {/* the name */}
      <path d="M1124 428H1366V474H1124Z" fill="var(--leaf-line)" stroke="var(--gold)" />
      <text x="1245" y="462" textAnchor="middle" fill="#fdf6e6" stroke="none" style={{ fontFamily: 'var(--font-heading)', fontSize: 33, fontStyle: 'italic' }}>Angel Touch</text>

      {/* doorway: light inside, the jali above, two doors */}
      <path d="M1176 660V552C1176 512 1206 484 1245 484C1284 484 1314 512 1314 552V660Z" fill="var(--paper)" />
      <path d="M1182 552C1182 516 1210 490 1245 490C1280 490 1308 516 1308 552Z" fill="var(--window)" />
      <Jali />
      <path d="M1183 552H1307V660H1183Z" fill="var(--inside)" />
      {/* inside: a hanging brass lamp and a curtain */}
      <path d="M1183 552H1200C1204 590 1196 630 1192 660H1183ZM1307 552H1290C1286 590 1294 630 1298 660H1307Z" fill="var(--gold)" strokeWidth={THIN} />
      <g transform="translate(1245 552)">
        <g className="ds-hang" style={{ animationDuration: '6s' }}>
          <path d="M0 0V28" strokeWidth={THIN} />
          <path d="M-13 32H13C12 41 6 45 0 45C-6 45 -12 41 -13 32Z" fill="var(--gold)" />
          <path className="ds-flame" d="M0 32C-5 27 -3 22 0 16C3 22 5 27 0 32Z" fill="#f7a53c" stroke="none" />
        </g>
      </g>
      <g transform="translate(1183 552)"><g className="ds-door"><path d={DOOR_HALF} fill="var(--leaf)" /><path d={panels(0)} strokeWidth={THIN} /><circle cx="55" cy="51" r="3" fill="var(--gold)" strokeWidth={THIN} /></g></g>
      <g transform="translate(1307 552) scale(-1 1)"><g className="ds-door"><path d={DOOR_HALF} fill="var(--leaf)" /><path d={panels(0)} strokeWidth={THIN} /><circle cx="55" cy="51" r="3" fill="var(--gold)" strokeWidth={THIN} /></g></g>
      <path d="M1176 660V552C1176 512 1206 484 1245 484C1284 484 1314 512 1314 552V660M1182 552H1308" />
      <Toran />

      {/* left window: brass and bottles on a shelf */}
      <path d="M1006 492H1142V622H1006Z" fill="var(--window)" />
      <path d="M1006 560H1142" strokeWidth={THIN} />
      <path d="M1022 560V540C1022 534 1028 534 1028 528V520H1038V528C1038 534 1044 534 1044 540V560ZM1056 560C1050 552 1052 540 1062 536V530H1078V536C1088 540 1090 552 1084 560ZM1100 560V536H1124V560Z" fill="var(--paper)" strokeWidth={THIN} />
      <path d="M1029 520V513H1037V520ZM1096 536H1128V529H1096Z" fill="var(--gold)" strokeWidth={THIN} />
      <path d="M1026 622C1020 606 1026 592 1044 592C1062 592 1068 606 1062 622ZM1084 622V598H1126V622Z" fill="var(--paper)" strokeWidth={THIN} />
      <path d="M1036 592C1034 584 1042 582 1044 576C1046 582 1054 584 1052 592ZM1084 606H1126" fill="var(--gold)" strokeWidth={THIN} />
      <path d="M998 622H1150V632H998Z" fill="var(--gold)" />

      {/* right window: a half-drawn curtain and a lotus in a bowl */}
      <path d="M1350 492H1482V622H1350Z" fill="var(--window)" />
      <path d="M1350 492H1398C1400 530 1382 566 1366 580C1372 594 1374 608 1374 622H1350Z" fill="var(--tint)" strokeWidth={THIN} />
      <path d="M1364 492C1364 530 1360 560 1356 580M1382 492C1382 530 1372 560 1362 580" strokeWidth="1" />
      <path d="M1410 600C1412 614 1424 620 1438 620C1452 620 1464 614 1466 600Z" fill="var(--gold)" strokeWidth={THIN} />
      <path d="M1438 600C1426 594 1420 584 1420 574C1430 576 1436 586 1438 600C1440 586 1446 576 1456 574C1456 584 1450 594 1438 600C1430 590 1430 572 1438 562C1446 572 1446 590 1438 600Z" fill="var(--paper)" strokeWidth={THIN} />
      <path d="M1342 622H1490V632H1342Z" fill="var(--gold)" />

      {/* plinth and steps */}
      <path d="M968 650H1170V664H968ZM1320 650H1512V664H1320Z" fill="var(--tint)" />
      <path d="M1164 656H1326V666H1164ZM1150 666H1340V678H1150Z" fill="var(--paper)" />
    </g>
  )
}

/** The neem at the corner, with a pair of parakeets. */
function Neem() {
  const spray = (x: number, y: number, a: number, s: number, d: number) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <g className="ds-hang" style={{ animationDelay: `${d}s`, animationDuration: `${5 + (Math.abs(d) % 2)}s` }}>
        <path d="M0 0C4 26 2 54 -2 86" stroke="var(--leaf-line)" />
        {[12, 26, 40, 54, 68].map((t) => (
          <path key={t} d={`M1 ${t}C-10 ${t - 4} -22 ${t + 2} -28 ${t + 14}C-16 ${t + 16} -6 ${t + 10} 1 ${t}C10 ${t - 5} 22 ${t} 29 ${t + 11}C18 ${t + 14} 8 ${t + 10} 1 ${t}`} fill="var(--leaf)" strokeWidth="1" />
        ))}
      </g>
    </g>
  )
  return (
    <g>
      <path d="M1566 668C1572 600 1566 540 1556 470C1546 410 1520 370 1484 330M1600 668C1600 600 1596 540 1600 460M1556 470C1570 420 1584 380 1590 320" fill="none" strokeWidth="3" />
      <path d="M1566 668C1572 600 1566 540 1556 470C1552 446 1545 424 1534 404C1556 416 1570 436 1578 460C1580 430 1584 400 1592 370L1612 380V668Z" fill="var(--bark)" />
      {[[1490, 300, 16, 1.15, -1], [1530, 250, 4, 1.3, -2.2], [1580, 236, -6, 1.4, -3.1], [1470, 352, 30, 0.8, -0.4], [1556, 330, 2, 1.15, -1.7], [1606, 320, -10, 1.3, -2.7], [1520, 372, 12, 0.85, -3.6]].map(([x, y, a, s, d]) => spray(x, y, a, s, d))}
    </g>
  )
}

function Auto() {
  const wheel = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <circle r="17" fill="var(--line)" />
      <g className="ds-wheel"><circle r="10" fill="var(--paper)" /><path d="M-10 0H10M0 -10V10M-7 -7L7 7M-7 7L7 -7" strokeWidth={THIN} /></g>
    </g>
  )
  return (
    <g className="ds-auto">
      <g transform="translate(0 728)">
        <ellipse cx="96" cy="19" rx="104" ry="5" fill="var(--shade)" stroke="none" />
        <g className="ds-bump">
          {/* body */}
          <path d="M8 -6C2 -30 4 -50 12 -58H110L116 -40C140 -40 166 -34 178 -18C182 -12 182 -8 182 -4H8Z" fill="#2e7a3a" />
          <path d="M8 -20H116L120 -30" stroke="#f0c552" strokeWidth="3" />
          {/* roof */}
          <path d="M10 -58C12 -92 22 -118 40 -122H104C124 -122 138 -100 146 -62" fill="none" strokeWidth="3" />
          <path d="M8 -84C12 -110 24 -126 42 -128H106C122 -128 134 -116 142 -98C120 -104 60 -106 8 -84Z" fill="#f0c552" />
          <path d="M104 -102C120 -101 130 -99 137 -96L147 -62L120 -40L110 -58Z" fill="var(--window)" fillOpacity="0.85" />
          {/* seat and the guest's dupatta, left free in the wind */}
          <path d="M22 -58V-86C22 -92 38 -92 40 -86L44 -58Z" fill="#164a24" />
          <path className="ds-scarf" d="M30 -70C16 -78 6 -62 -8 -68C-20 -73 -26 -62 -42 -70C-40 -64 -42 -60 -46 -57C-30 -50 -22 -60 -10 -56C4 -51 14 -62 31 -61Z" fill="#edc179" strokeWidth={THIN} />
          <path d="M76 -58V-96" strokeWidth={THIN} />
          <circle cx="176" cy="-22" r="6" fill="#fff3cf" />
          <path className="ds-beam" d="M182 -26L300 -52V22L182 -16Z" fill="url(#ds-head)" stroke="none" />
          <path d="M150 -8H184V0H150Z" fill="var(--line)" />
        </g>
        {wheel(40)}
        {wheel(158)}
      </g>
    </g>
  )
}

export function DoorstepScene() {
  return (
    <svg viewBox="0 0 1600 760" preserveAspectRatio="xMaxYMax slice" className="at-scene" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="ds-stars" fill="#fdf3d7" stroke="none">{STARS.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} style={{ animationDelay: `${-i * 0.7}s` }} />)}</g>
      <g className="ds-sun"><circle cx="900" cy="250" r="54" fill="var(--sun)" stroke="none" /><circle className="ds-halo" cx="900" cy="250" r="74" stroke="var(--sun)" strokeWidth="1.5" /><path className="ds-moon" d="M884 208A44 44 0 1 0 936 270A36 36 0 1 1 884 208Z" fill="#fbeec8" stroke="none" /></g>
      <FarCity />

      {/* hedge and the low wall along the footpath */}
      <path d="M-20 612C10 566 44 590 62 578C86 552 124 566 138 590C164 560 206 566 220 596C256 570 290 580 306 602C340 566 388 576 404 600C436 572 470 582 486 604C524 570 566 580 580 602C616 572 660 580 676 604C712 574 752 584 768 606C800 578 842 586 856 608C890 582 930 590 946 612L984 640H-20Z" fill="var(--leaf)" strokeWidth={THIN} />
      <path d="M40 600c4 -8 12 -8 14 0M150 600c4 -8 12 -8 14 0M262 606c4 -8 12 -8 14 0M356 598c4 -8 12 -8 14 0M520 600c4 -8 12 -8 14 0M622 600c4 -8 12 -8 14 0M800 604c4 -8 12 -8 14 0M902 606c4 -8 12 -8 14 0" strokeWidth={THIN} />
      <path d="M-10 622H982V664H-10Z" fill="var(--paper)" />
      <path d="M-14 614H982V624H-14Z" fill="var(--tint)" />
      <path d={Array.from({ length: 14 }, (_, i) => `M${18 + i * 70} 634h44v20h-44z`).join('')} strokeWidth={THIN} />

      {/* ground */}
      <path d="M-10 662H1610V698H-10Z" fill="var(--path)" />
      <path d="M-10 698H1610V770H-10Z" fill="var(--road)" stroke="none" />
      <path d="M-10 698H1610" />
      <path d="M-10 662H1610" strokeWidth={THIN} />
      <path d="M20 750H1600" stroke="var(--path)" strokeWidth="4" strokeDasharray="56 44" />

      <Studio />
      <Neem />

      {/* rangoli at the step */}
      <g transform="translate(1245 688) scale(1 .16)" stroke="var(--gold)" strokeWidth="3">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} className="ds-draw" pathLength={1} transform={`rotate(${a})`} d="M0 -14C-22 -34 -16 -52 0 -62C16 -52 22 -34 0 -14" />)}
        <circle r="10" fill="var(--clay)" stroke="none" />
      </g>

      {/* tulsi in its planter */}
      <g transform="translate(1384 660)">
        <g className="ds-hang ds-up" style={{ animationDuration: '6.5s' }}>
          <path d="M0 -40C-2 -60 0 -76 0 -92M0 -50C-12 -58 -18 -66 -20 -78M0 -56C12 -62 18 -72 19 -84" stroke="var(--leaf-line)" />
          <path d="M0 -92c-9 -4 -10 -14 0 -20c10 6 9 16 0 20M-20 -78c-9 0 -14 -9 -9 -18c10 1 14 10 9 18M19 -84c0 -10 8 -16 17 -12c0 10 -7 15 -17 12M-12 -60c-9 4 -18 -1 -19 -10c9 -3 17 1 19 10M12 -64c4 -9 14 -11 20 -4c-4 8 -13 10 -20 4M0 -66c-8 -4 -9 -12 -2 -17c8 4 9 11 2 17" fill="var(--leaf)" strokeWidth={THIN} />
        </g>
        <path d="M-24 -42H24V-32H18V-8H24V4H-24V-8H-18V-32H-24Z" fill="var(--clay)" />
        <path d="M0 -28L7 -20L0 -12L-7 -20Z" fill="var(--gold)" strokeWidth={THIN} />
      </g>

      {/* street lamp */}
      <g transform="translate(890 0)">
        <circle className="ds-glow" cx="0" cy="412" r="92" fill="url(#ds-lamp)" stroke="none" />
        <path d="M-3 664V436H3V664ZM-9 664V648H9V664Z" fill="var(--line)" />
        <path d="M-14 392H14L10 432H-10Z" fill="var(--window)" />
        <path d="M-20 392C-12 380 -6 378 0 368C6 378 12 380 20 392ZM-10 432H10V438H-10Z" fill="var(--paper)" />
      </g>
      <defs><radialGradient id="ds-lamp"><stop offset="0" stopColor="#fbdc93" stopOpacity="0.75" /><stop offset="1" stopColor="#fbdc93" stopOpacity="0" /></radialGradient><linearGradient id="ds-head"><stop offset="0" stopColor="#fbe2a4" /><stop offset="1" stopColor="#fbe2a4" stopOpacity="0" /></linearGradient></defs>

      {/* pigeons that come and go */}
      <g className="ds-birds" strokeWidth="2.2">
        {[[0, 0], [44, 22], [80, -10]].map(([x, y], i) => <path key={x} className="ds-bird" style={{ animationDelay: `${-i * 0.23}s` }} d={`M${x - 13} ${y - 6}C${x - 7} ${y - 8} ${x - 2} ${y - 3} ${x} ${y}C${x + 2} ${y - 3} ${x + 7} ${y - 8} ${x + 13} ${y - 6}`} />)}
      </g>

      <Auto />
    </svg>
  )
}
