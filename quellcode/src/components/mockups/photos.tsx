/*
 * Art-directed "photographs" for the concept mockups, built from CSS layers
 * plus a grain overlay. No external image hosts are needed, so the site stays
 * fast, self-contained and GDPR-friendly.
 */
import type { CSSProperties, ReactNode } from 'react'

const abs: CSSProperties = { position: 'absolute' }

function Frame({ bg, children, style }: { bg: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className="grain" style={{ position: 'relative', overflow: 'hidden', width: '100%', height: '100%', background: bg, containerType: 'inline-size', ...style }}>
      {children}
    </div>
  )
}

/* ---------- AURELLE: skincare still lifes ---------- */

type Vessel = 'dropper' | 'jar' | 'tube' | 'pump'

function Bottle({ kind, glass, x, w, bottom, h }: { kind: Vessel; glass: string; x: string; w: string; bottom: string; h: string }) {
  const label = (
    <div style={{ ...abs, left: '18%', right: '18%', top: kind === 'jar' ? '38%' : '42%', bottom: kind === 'jar' ? '22%' : '20%', background: 'rgba(250,246,240,.92)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
      <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: '9cqw', letterSpacing: '.2em', color: '#4a3d31' }}>AURELLE</span>
      <span style={{ width: '40%', height: 1, background: '#4a3d3155' }} />
    </div>
  )
  const body: CSSProperties = {
    ...abs, left: 0, right: 0, bottom: 0,
    background: `linear-gradient(90deg, rgba(0,0,0,.28), transparent 22%, rgba(255,255,255,.35) 34%, transparent 46%, transparent 70%, rgba(0,0,0,.3)), ${glass}`,
  }
  return (
    <div style={{ ...abs, left: x, width: w, bottom, height: h, containerType: 'inline-size' }}>
      {/* contact shadow */}
      <div style={{ ...abs, left: '-10%', right: '-60%', bottom: '-4%', height: '9%', borderRadius: '50%', background: 'rgba(70,50,30,.35)', filter: 'blur(6px)', transform: 'skewX(-30deg)' }} />
      {kind === 'dropper' && (
        <>
          <div style={{ ...body, top: '34%', borderRadius: '10% 10% 6% 6% / 8% 8% 4% 4%' }}>{label}</div>
          <div style={{ ...abs, left: '32%', right: '32%', top: '24%', height: '11%', background: 'linear-gradient(90deg,#1d1a17,#57504a 40%,#1d1a17)', borderRadius: 2 }} />
          <div style={{ ...abs, left: '36%', right: '36%', top: '0%', height: '25%', background: 'linear-gradient(90deg,#191512,#4b433d 35%,#1a1613)', borderRadius: '50% 50% 10% 10% / 30% 30% 4% 4%' }} />
        </>
      )}
      {kind === 'pump' && (
        <>
          <div style={{ ...body, top: '30%', borderRadius: '6px' }}>{label}</div>
          <div style={{ ...abs, left: '34%', right: '34%', top: '18%', height: '13%', background: 'linear-gradient(90deg,#b9ab97,#efe5d6 40%,#a89a86)' }} />
          <div style={{ ...abs, left: '44%', right: '44%', top: '6%', height: '13%', background: 'linear-gradient(90deg,#b9ab97,#efe5d6 40%,#a89a86)' }} />
          <div style={{ ...abs, left: '20%', right: '38%', top: '2%', height: '6%', borderRadius: 3, background: 'linear-gradient(#efe5d6,#b9ab97)' }} />
        </>
      )}
      {kind === 'jar' && (
        <>
          <div style={{ ...body, top: '30%', borderRadius: '10px 10px 14px 14px' }}>{label}</div>
          <div style={{ ...abs, left: '-2%', right: '-2%', top: '6%', height: '26%', borderRadius: '8px 8px 3px 3px', background: 'linear-gradient(90deg,#8b7253,#d8bf96 35%,#f2dfbf 45%,#a88b65 70%,#7a6247)' }} />
        </>
      )}
      {kind === 'tube' && (
        <>
          <div style={{ ...body, top: '0%', bottom: '12%', borderRadius: '2px 2px 40% 40% / 2px 2px 8% 8%' }}>{label}</div>
          <div style={{ ...abs, left: '22%', right: '22%', bottom: 0, height: '13%', borderRadius: 4, background: 'linear-gradient(90deg,#8b7253,#d8bf96 35%,#f2dfbf 45%,#a88b65 70%,#7a6247)' }} />
        </>
      )}
    </div>
  )
}

export function AurelleHeroPhoto() {
  return (
    <Frame bg="radial-gradient(120% 90% at 22% 12%, #F7F0E6 0%, #E9DDCC 52%, #D6C6B0 100%)">
      {/* window-blind light falling across the wall */}
      <div style={{ ...abs, inset: '-20%', background: 'repeating-linear-gradient(118deg, transparent 0 46px, rgba(110,82,52,.13) 46px 84px)', filter: 'blur(7px)', WebkitMaskImage: 'radial-gradient(70% 60% at 65% 35%, #000 30%, transparent 75%)', maskImage: 'radial-gradient(70% 60% at 65% 35%, #000 30%, transparent 75%)' }} />
      {/* stone plinth */}
      <div style={{ ...abs, left: '22%', width: '56%', bottom: 0, height: '30%', background: 'linear-gradient(90deg,#cdbfab,#efe7dc 30%,#e6dccd 58%,#c4b49e)' }} />
      <div style={{ ...abs, left: '22%', width: '56%', bottom: '26.5%', height: '7%', borderRadius: '50%', background: 'radial-gradient(60% 70% at 45% 40%, #fbf6ef, #e5d9c8)' }} />
      <Bottle kind="dropper" glass="linear-gradient(90deg,#7a4519,#b8743a 40%,#cf9256 52%,#9c5b26)" x="40%" w="17%" bottom="29%" h="44%" />
      <Bottle kind="jar" glass="linear-gradient(90deg,#e7ddd0,#fbf7f1 45%,#ded2c2)" x="60%" w="13%" bottom="29%" h="14%" />
      {/* dried stem */}
      <div style={{ ...abs, left: '30%', bottom: '29.5%', width: 2, height: '38%', background: '#8a7354', transform: 'rotate(-14deg)', transformOrigin: 'bottom' }} />
      <div style={{ ...abs, left: '24.6%', bottom: '63%', width: '5%', height: '7%', borderRadius: '50%', background: 'radial-gradient(#c8ad86,#9b8160)', transform: 'rotate(-14deg)' }} />
    </Frame>
  )
}

export function AurelleProductPhoto({ variant }: { variant: 0 | 1 | 2 }) {
  const bgs = [
    'radial-gradient(100% 80% at 30% 20%, #F3ECE2, #E2D5C3)',
    'radial-gradient(100% 80% at 70% 20%, #EFE6DA, #D9CAB5)',
    'radial-gradient(100% 80% at 40% 10%, #F5F0E9, #E6DCCF)',
  ]
  return (
    <Frame bg={bgs[variant]}>
      <div style={{ ...abs, left: 0, right: 0, bottom: 0, height: '24%', background: 'linear-gradient(#d9cbb7,#e8dece)' }} />
      {variant === 0 && <Bottle kind="pump" glass="linear-gradient(90deg,#e9dfd2,#fbf8f3 45%,#ddd0bf)" x="38%" w="24%" bottom="18%" h="62%" />}
      {variant === 1 && <Bottle kind="dropper" glass="linear-gradient(90deg,#4c5a3a,#7d8f5d 45%,#55653f)" x="40%" w="20%" bottom="18%" h="58%" />}
      {variant === 2 && (
        <>
          <Bottle kind="tube" glass="linear-gradient(90deg,#d8c4a8,#f3e7d6 45%,#cdb89b)" x="30%" w="16%" bottom="18%" h="56%" />
          <Bottle kind="jar" glass="linear-gradient(90deg,#e7ddd0,#fbf7f1 45%,#ded2c2)" x="52%" w="22%" bottom="18%" h="20%" />
        </>
      )}
    </Frame>
  )
}

/* ---------- SUNDAY: café table, shot from above ---------- */

export function CoffeeTablePhoto({ pastry = true, tone = 0 }: { pastry?: boolean; tone?: 0 | 1 }) {
  const wood = tone === 0
    ? 'repeating-linear-gradient(91deg, #a8744f 0 7px, #9b6946 7px 10px, #b27f59 10px 19px, #a06d49 19px 23px)'
    : 'repeating-linear-gradient(89deg, #c9b8a1 0 9px, #bead95 9px 12px, #d2c2ab 12px 22px)'
  return (
    <Frame bg={wood}>
      <div style={{ ...abs, inset: 0, background: 'radial-gradient(90% 80% at 30% 25%, rgba(255,235,200,.28), transparent 60%), linear-gradient(180deg, transparent 60%, rgba(40,20,10,.25))' }} />
      {/* saucer + cup */}
      <div style={{ ...abs, left: '14%', top: '16%', width: '48%', aspectRatio: '1', borderRadius: '50%', boxShadow: '18px 26px 40px rgba(40,20,8,.45)', background: 'radial-gradient(circle at 42% 38%, #fffaf2, #efe4d4 58%, #d9c9b2 70%, #f4ebdf 72%, #e2d4c0 100%)' }}>
        <div style={{ ...abs, left: '17%', top: '17%', width: '66%', height: '66%', borderRadius: '50%', boxShadow: '8px 12px 18px rgba(50,25,10,.35)', background: 'radial-gradient(circle at 40% 36%, #ffffff, #f1e8dc 80%, #dccdb9)' }}>
          <div style={{ ...abs, inset: '9%', borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, #f4e6d0 0 9%, #c48b57 10% 13%, #efdcc0 14% 22%, #b97c48 23% 27%, #e6cfac 28% 36%, #9c6236 37% 55%, #6b3b1d 70%, #3e2212 100%)' }} />
        </div>
        <div style={{ ...abs, right: '-7%', top: '44%', width: '16%', height: '12%', borderRadius: 30, background: 'linear-gradient(#fffaf3,#e3d6c3)', boxShadow: '4px 6px 8px rgba(50,25,10,.3)' }} />
      </div>
      {/* spoon */}
      <div style={{ ...abs, left: '62%', top: '10%', width: '4%', height: '34%', borderRadius: 20, transform: 'rotate(24deg)', background: 'linear-gradient(90deg,#8d8a84,#e9e7e2 45%,#9b978f)', boxShadow: '6px 8px 10px rgba(40,20,8,.35)' }} />
      {pastry && (
        <div style={{ ...abs, right: '-6%', bottom: '-10%', width: '46%', aspectRatio: '1', borderRadius: '50%', boxShadow: '14px 20px 30px rgba(40,20,8,.45)', background: 'radial-gradient(circle at 45% 40%, #fbf6ee, #ece2d3 70%, #d8c8b1)' }}>
          <div style={{ ...abs, inset: '20%', borderRadius: '46% 54% 50% 50%', background: 'repeating-radial-gradient(circle at 48% 50%, #b87437 0 5px, #e6b377 5px 11px, #c98a4b 11px 14px)', boxShadow: 'inset -6px -8px 14px rgba(80,40,10,.45)' }} />
        </div>
      )}
      {/* folded menu card */}
      <div style={{ ...abs, left: '4%', bottom: '-6%', width: '30%', height: '30%', transform: 'rotate(-8deg)', background: '#f5efe5', boxShadow: '8px 10px 18px rgba(40,20,8,.3)', padding: '6%' }}>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontStyle: 'italic', fontSize: '4.2cqw', color: '#4A2E21' }}>Sunday.</div>
        {[70, 52, 64].map((w, i) => <div key={i} style={{ height: 3, width: `${w}%`, background: '#4A2E2133', marginTop: 8 }} />)}
      </div>
    </Frame>
  )
}

export function CafeInteriorPhoto() {
  return (
    <Frame bg="linear-gradient(180deg,#e8d7bf 0%,#dcc5a6 62%,#a87c55 62%,#8f6545 100%)">
      {/* big window with warm light */}
      <div style={{ ...abs, left: '12%', top: '10%', width: '46%', height: '48%', background: 'linear-gradient(160deg,#fff6e3,#f3dfbd)', boxShadow: 'inset 0 0 0 6px #6b4a33' }}>
        <div style={{ ...abs, left: '50%', top: 0, bottom: 0, width: 6, background: '#6b4a33' }} />
        <div style={{ ...abs, top: '50%', left: 0, right: 0, height: 6, background: '#6b4a33' }} />
      </div>
      {/* hanging lamps */}
      {[68, 84].map((l) => (
        <div key={l} style={{ ...abs, left: `${l}%`, top: 0, width: 2, height: '24%', background: '#3a2a20' }}>
          <div style={{ ...abs, left: -18, top: '100%', width: 38, height: 20, borderRadius: '38px 38px 0 0', background: '#3a2a20' }} />
          <div style={{ ...abs, left: -50, top: '120%', width: 100, height: 80, background: 'radial-gradient(closest-side, rgba(255,226,170,.7), transparent)' }} />
        </div>
      ))}
      {/* counter */}
      <div style={{ ...abs, left: '62%', right: 0, top: '48%', height: '20%', background: 'linear-gradient(#efe6d8,#d9cab4)' }} />
      {/* light pool on floor */}
      <div style={{ ...abs, left: '8%', top: '64%', width: '50%', height: '30%', background: 'rgba(255,240,210,.35)', filter: 'blur(14px)', transform: 'skewX(-24deg)' }} />
    </Frame>
  )
}

/* ---------- FORM: training studio ---------- */

function Kettlebell({ x, bottom, size, tone = 'iron' }: { x: string; bottom: string; size: string; tone?: 'iron' | 'olive' }) {
  const fill = tone === 'iron' ? ['#5b5b57', '#1d1d1b'] : ['#B9CB8E', '#56663a']
  const id = `kb-${tone}-${x}`
  return (
    <svg viewBox="0 0 100 110" style={{ ...abs, left: x, bottom, width: size, overflow: 'visible' }} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="35%" cy="35%" r="75%">
          <stop offset="0" stopColor={fill[0]} />
          <stop offset="1" stopColor={fill[1]} />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="108" rx="52" ry="7" fill="rgba(0,0,0,.45)" style={{ filter: 'blur(3px)' }} />
      <path d="M26 46 C22 20 32 6 50 6 C68 6 78 20 74 46" fill="none" stroke={`url(#${id})`} strokeWidth="11" strokeLinecap="round" />
      <circle cx="50" cy="70" r="38" fill={`url(#${id})`} />
      <ellipse cx="36" cy="56" rx="10" ry="16" fill="rgba(255,255,255,.12)" transform="rotate(30 36 56)" />
    </svg>
  )
}

export function GymPhoto({ variant = 0 }: { variant?: 0 | 1 | 2 }) {
  if (variant === 1)
    return (
      <Frame bg="linear-gradient(180deg,#d9d8d1 0%,#cfcdc5 70%,#b8b6ae 70%,#a9a79f 100%)">
        <div style={{ ...abs, inset: 0, background: 'radial-gradient(60% 70% at 80% 10%, rgba(255,255,250,.6), transparent 70%)' }} />
        <Kettlebell x="18%" bottom="12%" size="26%" tone="olive" />
        <Kettlebell x="50%" bottom="12%" size="20%" />
      </Frame>
    )
  if (variant === 2)
    return (
      <Frame bg="linear-gradient(180deg,#2f302c,#1f201d)">
        {/* rope hanging in a light beam */}
        <div style={{ ...abs, left: '30%', top: '-10%', width: '40%', height: '120%', background: 'linear-gradient(180deg, rgba(255,255,235,.25), transparent 80%)', transform: 'skewX(-12deg)', filter: 'blur(10px)' }} />
        {[44, 54].map((l) => <div key={l} style={{ ...abs, left: `${l}%`, top: 0, width: '3.5%', height: '88%', borderRadius: 20, background: 'repeating-linear-gradient(160deg,#cdbb93 0 5px,#a8956c 5px 10px)' }} />)}
      </Frame>
    )
  return (
    <Frame bg="linear-gradient(180deg,#3d3d39 0%,#2a2a27 64%,#4a4944 64%,#2e2e2b 100%)">
      <div style={{ ...abs, inset: 0, background: 'radial-gradient(55% 80% at 18% 0%, rgba(255,252,236,.42), transparent 70%)' }} />
      <div style={{ ...abs, left: '-5%', top: '64%', width: '70%', height: '36%', background: 'linear-gradient(90deg, rgba(255,250,230,.18), transparent)', filter: 'blur(8px)' }} />
      {/* wall slats */}
      <div style={{ ...abs, right: 0, top: 0, width: '38%', height: '64%', background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 2px, transparent 2px 26px)' }} />
      <Kettlebell x="56%" bottom="16%" size="17%" tone="olive" />
      <Kettlebell x="72%" bottom="16%" size="13%" />
      <Kettlebell x="84%" bottom="16%" size="10%" />
    </Frame>
  )
}

/* ---------- ATELIER NORD: architecture ---------- */

export function ArchPhoto({ variant = 0 }: { variant?: 0 | 1 | 2 | 3 }) {
  if (variant === 1)
    // staircase in side light
    return (
      <Frame bg="linear-gradient(180deg,#e9e6e0,#dcd8d0)">
        <div style={{ ...abs, inset: 0, background: 'linear-gradient(135deg,#f6f4ef 0%,#d1ccc2 100%)', clipPath: 'polygon(0 100%, 0 80%, 16% 80%, 16% 66%, 32% 66%, 32% 52%, 48% 52%, 48% 38%, 64% 38%, 64% 24%, 80% 24%, 80% 10%, 100% 10%, 100% 100%)' }} />
        <div style={{ ...abs, inset: 0, background: 'linear-gradient(90deg, rgba(80,70,60,.18), transparent 60%)', clipPath: 'polygon(0 100%, 0 80%, 16% 80%, 16% 66%, 32% 66%, 32% 52%, 48% 52%, 48% 38%, 64% 38%, 64% 24%, 80% 24%, 80% 10%, 100% 10%, 100% 100%)' }} />
        <div style={{ ...abs, left: '10%', top: '6%', width: 2, height: '70%', background: '#2b2a27' }} />
      </Frame>
    )
  if (variant === 2)
    // facade with vertical fins
    return (
      <Frame bg="linear-gradient(180deg,#cfd3d4 0%,#e9e9e5 100%)">
        <div style={{ ...abs, left: '8%', right: '8%', top: '14%', bottom: 0, background: 'repeating-linear-gradient(90deg, #f3f1ec 0 18px, #c9c4ba 18px 22px, #e2ded6 22px 34px)', boxShadow: '0 -1px 0 #bdb8ae' }} />
        <div style={{ ...abs, left: '8%', right: '8%', top: '14%', height: '6%', background: '#f6f4f0' }} />
        <div style={{ ...abs, left: '8%', right: '8%', top: '14%', bottom: 0, background: 'linear-gradient(90deg, rgba(0,0,0,.12), transparent 40%, rgba(0,0,0,.08))' }} />
      </Frame>
    )
  if (variant === 3)
    // window light on a plaster wall
    return (
      <Frame bg="linear-gradient(180deg,#e4dfd6,#d6cfc3)">
        {[[18, 14], [44, 14], [18, 46], [44, 46]].map(([l, t], i) => (
          <div key={i} style={{ ...abs, left: `${l}%`, top: `${t}%`, width: '22%', height: '28%', background: 'rgba(255,251,242,.85)', filter: 'blur(3px)', transform: 'skewY(-12deg) skewX(10deg)' }} />
        ))}
        <div style={{ ...abs, left: 0, right: 0, bottom: 0, height: '16%', background: '#c9c1b3' }} />
      </Frame>
    )
  // arched opening with light on the floor
  return (
    <Frame bg="linear-gradient(180deg,#efede8 0%,#e4e0d8 70%,#d7d1c6 70%,#cbc4b8 100%)">
      <div style={{ ...abs, left: '34%', width: '32%', top: '16%', height: '54%', borderRadius: '999px 999px 0 0', background: 'linear-gradient(180deg,#b9b2a6,#cbc5ba 60%,#d9d3c8)' }} />
      <div style={{ ...abs, left: '36.5%', width: '27%', top: '20%', height: '50%', borderRadius: '999px 999px 0 0', background: 'linear-gradient(180deg,#fbf9f4,#ebe6dd)' }} />
      {/* light thrown through the arch */}
      <div style={{ ...abs, left: '20%', width: '60%', top: '70%', height: '30%', background: 'rgba(255,252,245,.75)', clipPath: 'polygon(32% 0, 68% 0, 100% 100%, 0 100%)', filter: 'blur(2px)' }} />
      {/* bench */}
      <div style={{ ...abs, left: '70%', width: '22%', top: '62%', height: '3%', background: '#8f8676' }} />
      <div style={{ ...abs, left: '71%', width: '1.2%', top: '64%', height: '7%', background: '#6f6759' }} />
      <div style={{ ...abs, left: '89.5%', width: '1.2%', top: '64%', height: '7%', background: '#6f6759' }} />
    </Frame>
  )
}

/* ---------- RSV: cycle-ball wheel graphic ---------- */

export function Wheel({ size = 300, color = '#4DA8F0' }: { size?: number; color?: string }) {
  const spokes = Array.from({ length: 18 }, (_, i) => i * 10)
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="#fff" strokeWidth="9" opacity=".9" />
      <circle cx="100" cy="100" r="80" fill="none" stroke={color} strokeWidth="3" />
      {spokes.map((a) => (
        <line key={a} x1="100" y1="100" x2={100 + 80 * Math.cos((a * Math.PI) / 90)} y2={100 + 80 * Math.sin((a * Math.PI) / 90)} stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
      ))}
      <circle cx="100" cy="100" r="11" fill={color} />
    </svg>
  )
}
