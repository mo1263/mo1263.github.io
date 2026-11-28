/*
 * Mockup of Mo's own recipe web app (rezeptapp-blue.vercel.app), rebuilt in HTML
 * from its real UI. Food "photos" are CSS illustrations so no third-party images are used.
 */
import type { CSSProperties, ReactNode } from 'react'

const bg = '#1B1A17'
const card = '#262420'
const line = '#34322D'
const text = '#EEE9DF'
const mute = '#A39E92'
const green = '#93B37E'
const greenDeep = '#2C3A27'
const font = '"Manrope Variable", Manrope, system-ui, sans-serif'
const abs: CSSProperties = { position: 'absolute' }

function Grain({ children, bgc }: { children: ReactNode; bgc: string }) {
  return <div className="grain" style={{ position: 'relative', overflow: 'hidden', width: '100%', height: '100%', background: bgc }}>{children}</div>
}

export function SoupPhoto() {
  return (
    <Grain bgc="repeating-linear-gradient(90deg,#bcd9dc 0 26px,#b2d1d4 26px 30px)">
      <div style={{ ...abs, inset: 0, background: 'radial-gradient(80% 70% at 30% 20%, rgba(255,255,255,.35), transparent 60%)' }} />
      <div style={{ ...abs, left: '26%', top: '8%', width: '48%', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle at 45% 40%, #c9d6d2, #9fb2ad 70%, #8aa19b)', boxShadow: '14px 20px 30px rgba(30,50,50,.35)' }}>
        <div style={{ ...abs, inset: '13%', borderRadius: '50%', background: 'radial-gradient(circle at 45% 40%, #e6b64a, #c98f22 70%, #a8741a)' }}>
          {[0, 72, 144, 216, 288].map((a) => (
            <div key={a} style={{ ...abs, left: '50%', top: '50%', width: '30%', height: '15%', borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #fff9ea, #ecdcb8)', transform: `rotate(${a}deg) translate(28%, -50%)`, transformOrigin: '0 50%', boxShadow: '2px 3px 4px rgba(80,50,10,.3)' }} />
          ))}
          <div style={{ ...abs, left: '42%', top: '42%', width: '16%', height: '16%', borderRadius: '50%', background: 'radial-gradient(#5f9a3a,#3d7425)' }} />
        </div>
      </div>
      <div style={{ ...abs, left: '4%', top: '18%', width: '12%', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #e9a67a, #b8693e)' }} />
      <div style={{ ...abs, left: '13%', top: '14%', width: '12%', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #e9a67a, #b8693e)' }} />
      <div style={{ ...abs, right: '6%', top: '4%', width: '4%', height: '48%', borderRadius: 20, transform: 'rotate(-16deg)', background: 'linear-gradient(90deg,#8d8a84,#ecebe7 45%,#9b978f)' }} />
    </Grain>
  )
}

export function CakePhoto() {
  return (
    <Grain bgc="radial-gradient(90% 80% at 40% 20%, #efe6da, #d2c2ae)">
      <div style={{ ...abs, left: '16%', right: '16%', bottom: '18%', height: '44%', borderRadius: '6px', background: 'linear-gradient(180deg,#4a2a1a 0 18%,#6b3d24 18% 100%)', boxShadow: '10px 18px 26px rgba(60,30,10,.35)' }} />
      <div style={{ ...abs, left: '16%', right: '16%', bottom: '58%', height: '8%', borderRadius: '50%', background: '#3d2216' }} />
      <div style={{ ...abs, left: '10%', right: '10%', bottom: '12%', height: '10%', borderRadius: '50%', background: 'radial-gradient(#fbf7f1,#e7ddd0)', zIndex: -1 }} />
    </Grain>
  )
}

export function LasagnePhoto() {
  return (
    <Grain bgc="linear-gradient(160deg,#3a3631,#24221f)">
      <div style={{ ...abs, left: '12%', right: '12%', top: '18%', bottom: '18%', borderRadius: 10, background: '#e8e2d8', padding: '5%' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 6, background: 'radial-gradient(circle at 30% 40%, #e7b45a 0 8%, transparent 9%), radial-gradient(circle at 65% 55%, #e2a94c 0 10%, transparent 11%), radial-gradient(circle at 45% 75%, #3f7a3a 0 6%, transparent 7%), linear-gradient(135deg,#c2452d,#a8381f)' }} />
      </div>
    </Grain>
  )
}

function Tile({ title, meta, photo }: { title: string; meta: string; photo?: ReactNode }) {
  return (
    <div style={{ background: card, borderRadius: 16, overflow: 'hidden', border: `1px solid ${line}` }}>
      <div style={{ height: 190, position: 'relative', display: 'grid', placeItems: 'center', fontSize: 44 }}>{photo ?? <span aria-hidden="true">🍽️</span>}</div>
      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{title}</div>
        <div style={{ color: mute, fontSize: 13, marginTop: 4 }}>{meta}</div>
      </div>
    </div>
  )
}

function Chip({ children, on }: { children: ReactNode; on?: boolean }) {
  return <span style={{ padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600, background: on ? green : card, color: on ? '#16200f' : text, border: on ? 'none' : `1px solid ${line}`, whiteSpace: 'nowrap' }}>{children}</span>
}

function Logo({ size = 34 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: size, height: size, borderRadius: 9, background: '#3e5a37', display: 'grid', placeItems: 'center' }}>
        <div style={{ width: size * 0.55, height: size * 0.3, borderRadius: `0 0 ${size}px ${size}px`, background: text, marginTop: size * 0.12 }} />
      </div>
      <span style={{ fontWeight: 800, fontSize: size * 0.56, letterSpacing: '-.02em' }}>Rezepte</span>
    </div>
  )
}

const NAV = ['Rezepte', 'Plan', 'Einkauf', 'Import', 'Mehr']

export function RezepteSite() {
  return (
    <div style={{ width: 1280, background: bg, color: text, fontFamily: font, padding: '22px 0 60px' }}>
      <div style={{ width: 1000, margin: '0 auto' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo />
          <div style={{ display: 'flex', gap: 6, background: card, borderRadius: 999, padding: 5, fontSize: 14, fontWeight: 600 }}>
            {NAV.map((n, i) => <span key={n} style={{ padding: '8px 16px', borderRadius: 999, background: i === 0 ? green : 'transparent', color: i === 0 ? '#16200f' : mute }}>{n}</span>)}
          </div>
        </nav>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '40px 0 22px' }}>
          <h1 style={{ fontSize: 46, fontWeight: 800, letterSpacing: '-.035em', margin: 0 }}>Was kochen wir heute?</h1>
          <span style={{ background: green, color: '#16200f', borderRadius: 999, padding: '14px 24px', fontWeight: 700 }}>+ Neu</span>
        </div>
        <div style={{ background: greenDeep, borderRadius: 16, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div><div style={{ fontWeight: 700 }}>Was kann ich kochen?</div><div style={{ color: '#b9c4ad', fontSize: 14, marginTop: 2 }}>Zutaten eingeben, die du da hast, passende Rezepte finden</div></div>
          <span style={{ color: '#b9c4ad', fontSize: 22 }}>›</span>
        </div>
        <div style={{ background: card, borderRadius: 999, padding: '16px 22px', color: mute, margin: '16px 0', fontSize: 15 }}>⌕&nbsp;&nbsp;Rezept, Zutat oder Schlagwort suchen …</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip on>Alle</Chip><Chip>♥ Favoriten</Chip><Chip>Fleisch</Chip><Chip>Fisch</Chip><Chip>Vegetarisch</Chip><Chip>Vegan</Chip><Chip>Suppe</Chip><Chip>Dessert</Chip><Chip>#Pasta</Chip>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: mute, fontSize: 14, margin: '24px 0 14px' }}><span>6 Rezepte</span><span>Neueste · A–Z · ★ Beste</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          <Tile title="Klassische Grießklößchensuppe" meta="20 Min. · Vegetarisch" photo={<SoupPhoto />} />
          <Tile title="Einfacher Schokoladenkuchen" meta="75 Min. · Vegetarisch" photo={<CakePhoto />} />
          <Tile title="Spinat-Gemüse-Lasagne" meta="80 Min. · Vegetarisch" photo={<LasagnePhoto />} />
          <Tile title="Tofu aus der Heißluftfritteuse" meta="26 Min. · Vegan" />
          <Tile title="Hummus" meta="Vegetarisch" />
          <Tile title="Homemade Nutella" meta="Vegan" />
        </div>
      </div>
    </div>
  )
}

export function RezepteMobile({ page = 0 }: { page?: 0 | 1 }) {
  if (page === 1)
    return (
      <div style={{ width: 390, background: bg, color: text, fontFamily: font, paddingBottom: 40 }}>
        <div style={{ height: 300, position: 'relative' }}><SoupPhoto /></div>
        <div style={{ padding: '20px 20px 0' }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.1, margin: 0 }}>Klassische Grießklößchensuppe</h2>
          <div style={{ color: mute, fontSize: 14, marginTop: 8 }}>20 Min. · Vegetarisch · Suppe</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
            <span style={{ flex: 1, textAlign: 'center', border: `1px solid ${green}`, color: green, borderRadius: 999, padding: '12px 0', fontWeight: 700, fontSize: 14 }}>Kochmodus</span>
            <span style={{ flex: 1.3, textAlign: 'center', background: green, color: '#16200f', borderRadius: 999, padding: '12px 0', fontWeight: 700, fontSize: 14 }}>Auf die Einkaufsliste</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22 }}>
            <span style={{ fontWeight: 700 }}>Zutaten</span>
            <span style={{ display: 'flex', gap: 14, alignItems: 'center', background: card, borderRadius: 999, padding: '6px 14px', fontSize: 14 }}>− <b>4</b> Portionen +</span>
          </div>
          {[['120 g', 'Hartweizengrieß'], ['40 g', 'weiche Butter'], ['2', 'Eier, Größe M'], ['½ TL', 'Salz'], ['1½ l', 'Brühe nach Wahl'], ['2 EL', 'Petersilie, gehackt']].map(([a, b]) => (
            <div key={b} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', padding: '11px 0', borderBottom: `1px solid ${line}`, fontSize: 15 }}><b>{a}</b><span>{b}</span></div>
          ))}
        </div>
      </div>
    )
  return (
    <div style={{ width: 390, background: bg, color: text, fontFamily: font, padding: '54px 18px 40px' }}>
      <Logo size={30} />
      <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1.05, margin: '22px 0 16px' }}>Was kochen wir heute?</h1>
      <div style={{ background: greenDeep, borderRadius: 14, padding: '14px 16px' }}><div style={{ fontWeight: 700, fontSize: 15 }}>Was kann ich kochen?</div><div style={{ color: '#b9c4ad', fontSize: 13 }}>Zutaten eingeben, Rezepte finden</div></div>
      <div style={{ background: card, borderRadius: 999, padding: '13px 18px', color: mute, margin: '12px 0', fontSize: 14 }}>⌕&nbsp;&nbsp;Suchen …</div>
      <div style={{ display: 'flex', gap: 6, overflow: 'hidden', marginBottom: 14 }}><Chip on>Alle</Chip><Chip>♥ Favoriten</Chip><Chip>Vegetarisch</Chip><Chip>Vegan</Chip></div>
      <div style={{ display: 'grid', gap: 12 }}>
        <Tile title="Klassische Grießklößchensuppe" meta="20 Min. · Vegetarisch" photo={<SoupPhoto />} />
        <Tile title="Einfacher Schokoladenkuchen" meta="75 Min. · Vegetarisch" photo={<CakePhoto />} />
      </div>
    </div>
  )
}
