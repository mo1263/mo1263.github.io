/*
 * Concept website mockups. Each renders at a fixed design width
 * (1280px desktop, 390px phone) and is scaled down by <Screen>.
 * They are real HTML, so they stay sharp at every size.
 */
import type { CSSProperties, ReactNode } from 'react'
import { AurelleHeroPhoto, AurelleProductPhoto, ArchPhoto, CafeInteriorPhoto, CoffeeTablePhoto, GymPhoto, Wheel } from './photos'

const serif = '"Instrument Serif", Georgia, serif'
const sans = '"Inter Variable", Inter, system-ui, sans-serif'
const display = '"Manrope Variable", Manrope, system-ui, sans-serif'

function Box({ w, h, children, style }: { w?: number | string; h: number | string; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ width: w ?? '100%', height: h, position: 'relative', overflow: 'hidden', ...style }}>{children}</div>
}

/* ------------------------------------------------------------------ */
/* AURELLE · Skincare                                                  */
/* ------------------------------------------------------------------ */
export function AurelleSite() {
  const ink = '#3B322A'
  return (
    <div style={{ width: 1280, background: '#F1EBE2', color: ink, fontFamily: sans }}>
      <div style={{ background: '#E4D9CA', fontSize: 12, letterSpacing: '.14em', textAlign: 'center', padding: '9px 0', textTransform: 'uppercase' }}>Kostenloser Versand ab 50 €</div>
      <nav style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '26px 56px', fontSize: 14 }}>
        <div style={{ display: 'flex', gap: 34 }}><span>Shop</span><span>Rituale</span><span>Inhaltsstoffe</span></div>
        <div style={{ fontFamily: serif, fontSize: 34, letterSpacing: '.32em' }}>AURELLE</div>
        <div style={{ display: 'flex', gap: 34, justifyContent: 'flex-end' }}><span>Suche</span><span>Konto</span><span>Warenkorb (0)</span></div>
      </nav>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr', gap: 56, padding: '28px 56px 80px', alignItems: 'end' }}>
        <div style={{ paddingBottom: 40 }}>
          <div style={{ fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', marginBottom: 26 }}>Neu · Serum Nº 3</div>
          <h1 style={{ fontFamily: serif, fontWeight: 400, fontSize: 104, lineHeight: 0.95, margin: 0, letterSpacing: '-.01em' }}>
            Haut, die zur <em>Ruhe</em> kommt.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, maxWidth: 420, margin: '30px 0 38px', color: '#6d6155' }}>Ein leichtes Serum mit Hafer und Squalan. Für Tage, an denen weniger mehr ist.</p>
          <div style={{ display: 'flex', gap: 14 }}>
            <span style={{ background: ink, color: '#F1EBE2', padding: '17px 34px', fontSize: 14, letterSpacing: '.08em' }}>SERUM ENTDECKEN</span>
            <span style={{ border: `1px solid ${ink}55`, padding: '17px 34px', fontSize: 14, letterSpacing: '.08em' }}>ZUM RITUAL</span>
          </div>
        </div>
        <Box h={640}><AurelleHeroPhoto /></Box>
      </section>
      <section style={{ padding: '0 56px 90px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `1px solid ${ink}22`, paddingTop: 28, marginBottom: 32 }}>
          <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 46, margin: 0 }}>Das tägliche Ritual</h2>
          <span style={{ fontSize: 14, borderBottom: `1px solid ${ink}` }}>Alle Produkte</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {[
            ['Reinigungsmilch', 'Sanft, ohne Duftstoffe', '28 €'],
            ['Serum Nº 3', 'Hafer & Squalan', '48 €'],
            ['Nachtcreme', 'Reichhaltig, beruhigend', '42 €'],
          ].map(([n, d, p], i) => (
            <div key={n}>
              <Box h={400}><AurelleProductPhoto variant={i as 0 | 1 | 2} /></Box>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 16 }}>
                <div><div style={{ fontFamily: serif, fontSize: 26 }}>{n}</div><div style={{ color: '#7d7065', fontSize: 14, marginTop: 4 }}>{d}</div></div>
                <div>{p}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ background: '#E4D9CA', padding: '90px 56px', textAlign: 'center' }}>
        <p style={{ fontFamily: serif, fontSize: 52, lineHeight: 1.15, margin: '0 auto', maxWidth: 900 }}><em>„Weniger Schritte, bessere Haut.</em> Wir entwickeln nur, was Ihre Haut wirklich braucht.“</p>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* SUNDAY · Café                                                       */
/* ------------------------------------------------------------------ */
const coffee = '#4A2E21'
const cream = '#F4EBDD'

export function SundaySite() {
  return (
    <div style={{ width: 1280, background: cream, color: coffee, fontFamily: sans }}>
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px 56px', fontSize: 15 }}>
        <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 38 }}>Sunday.</div>
        <div style={{ display: 'flex', gap: 38 }}><span>Karte</span><span>Frühstück</span><span>Über uns</span><span>Besuchen</span></div>
        <span style={{ background: coffee, color: cream, borderRadius: 999, padding: '13px 24px', fontWeight: 600 }}>Tisch reservieren</span>
      </nav>
      <section style={{ padding: '30px 56px 0' }}>
        <h1 style={{ fontFamily: display, fontWeight: 800, fontSize: 150, lineHeight: 0.86, letterSpacing: '-.05em', margin: 0 }}>
          Langsame Morgen.<br /><span style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-.02em' }}>Guter Kaffee.</span>
        </h1>
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 24, padding: '44px 56px 80px' }}>
        <Box h={560} style={{ borderRadius: 4 }}><CoffeeTablePhoto /></Box>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Box h={300} style={{ borderRadius: 4 }}><CafeInteriorPhoto /></Box>
          <div style={{ background: '#E9DCC8', padding: 30, flex: 1, borderRadius: 4 }}>
            <div style={{ fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: 16 }}>Öffnungszeiten</div>
            {[['Mo – Fr', '7:30 – 17:00'], ['Sa – So', '9:00 – 18:00']].map(([d, t]) => (
              <div key={d} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, padding: '10px 0', borderTop: `1px solid ${coffee}22` }}><span>{d}</span><span>{t}</span></div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, padding: '70px 56px 90px', background: '#EADFCD' }}>
        <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 64, lineHeight: 1, margin: 0 }}>Unsere Karte, <em>einfach & ehrlich.</em></h2>
        <div>
          {[['Flat White', '3,80'], ['Cappuccino', '3,40'], ['Zimtschnecke', '3,20'], ['Sauerteigbrot mit Butter', '4,50'], ['Granola, Joghurt & Beeren', '7,90']].map(([n, p]) => (
            <div key={n} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 21, padding: '15px 0', borderBottom: `1px solid ${coffee}22` }}><span>{n}</span><span>{p}</span></div>
          ))}
        </div>
      </section>
    </div>
  )
}

export function SundayMobile({ page = 0 }: { page?: 0 | 1 }) {
  return (
    <div style={{ width: 390, background: cream, color: coffee, fontFamily: sans }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '54px 22px 16px' }}>
        <div style={{ fontFamily: serif, fontStyle: 'italic', fontSize: 30 }}>Sunday.</div>
        <div style={{ display: 'grid', gap: 6 }}><i style={{ width: 26, height: 2, background: coffee }} /><i style={{ width: 26, height: 2, background: coffee }} /></div>
      </nav>
      {page === 0 ? (
        <>
          <h1 style={{ fontFamily: display, fontWeight: 800, fontSize: 58, lineHeight: 0.88, letterSpacing: '-.05em', margin: '18px 22px 0' }}>
            Langsame<br />Morgen.<br /><span style={{ fontFamily: serif, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-.02em' }}>Guter Kaffee.</span>
          </h1>
          <div style={{ margin: '26px 22px 0' }}><Box h={330} style={{ borderRadius: 6 }}><CoffeeTablePhoto /></Box></div>
          <p style={{ margin: '22px 22px', fontSize: 16, lineHeight: 1.55 }}>Ein Café für den Sonntag, an jedem Tag der Woche.</p>
          <div style={{ margin: '0 22px 40px', background: coffee, color: cream, borderRadius: 999, padding: '16px 0', textAlign: 'center', fontWeight: 600 }}>Tisch reservieren</div>
        </>
      ) : (
        <>
          <div style={{ margin: '10px 22px 0' }}><Box h={250} style={{ borderRadius: 6 }}><CafeInteriorPhoto /></Box></div>
          <h2 style={{ fontFamily: serif, fontWeight: 400, fontSize: 40, lineHeight: 1, margin: '26px 22px 12px' }}>Unsere Karte, <em>einfach & ehrlich.</em></h2>
          <div style={{ padding: '0 22px 40px' }}>
            {[['Flat White', '3,80'], ['Cappuccino', '3,40'], ['Zimtschnecke', '3,20'], ['Sauerteigbrot', '4,50'], ['Granola & Beeren', '7,90'], ['Hausgemachte Limo', '3,60']].map(([n, p]) => (
              <div key={n} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, padding: '13px 0', borderBottom: `1px solid ${coffee}22` }}><span>{n}</span><span>{p}</span></div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* FORM · Personal Training                                            */
/* ------------------------------------------------------------------ */
export function FormSite() {
  const olive = '#A4B879'
  const ink = '#141414'
  return (
    <div style={{ width: 1280, background: '#EDECE7', color: ink, fontFamily: display }}>
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 48px', fontSize: 14, fontWeight: 600 }}>
        <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: '-.04em' }}>FORM<span style={{ color: olive }}>.</span></div>
        <div style={{ display: 'flex', gap: 36, textTransform: 'uppercase', letterSpacing: '.08em', fontSize: 12 }}><span>Training</span><span>Coaches</span><span>Preise</span><span>Studio</span></div>
        <span style={{ background: olive, padding: '14px 24px', borderRadius: 999, fontWeight: 700 }}>Probetraining buchen →</span>
      </nav>
      <section style={{ padding: '0 48px' }}>
        <Box h={560} style={{ borderRadius: 10 }}>
          <GymPhoto />
          <div style={{ position: 'absolute', left: 48, bottom: 44, color: '#F4F3EE' }}>
            <div style={{ fontSize: 13, letterSpacing: '.2em', textTransform: 'uppercase', marginBottom: 18, opacity: 0.8 }}>Personal Training · Kleingruppen</div>
            <h1 style={{ fontWeight: 800, fontSize: 132, lineHeight: 0.84, letterSpacing: '-.055em', margin: 0 }}>Stärker.<br />Jede Woche.</h1>
          </div>
          <div style={{ position: 'absolute', right: 40, top: 36, width: 260, background: '#F4F3EE', borderRadius: 8, padding: 22, fontSize: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>Kostenloses Probetraining</div>
            <div style={{ color: '#55554f', lineHeight: 1.5 }}>45 Minuten, inklusive Kurzanalyse.</div>
            <div style={{ marginTop: 16, background: ink, color: '#fff', textAlign: 'center', padding: '12px 0', borderRadius: 999, fontWeight: 700 }}>Termin wählen</div>
          </div>
        </Box>
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', padding: '0 48px', marginTop: 0 }}>
        {[['1:1', 'Personal Training'], ['max. 6', 'Personen pro Gruppe'], ['60 min', 'pro Einheit'], ['7 Tage', 'Zugang zum Studio']].map(([a, b]) => (
          <div key={b} style={{ padding: '30px 0', borderBottom: '1px solid #00000018' }}>
            <div style={{ fontWeight: 800, fontSize: 44, letterSpacing: '-.04em' }}>{a}</div>
            <div style={{ fontSize: 14, color: '#55554f', marginTop: 4 }}>{b}</div>
          </div>
        ))}
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, padding: '56px 48px 80px' }}>
        {[['Kraft', 1], ['Kondition', 2], ['Mobilität', 1]].map(([t, v], i) => (
          <div key={t as string} style={{ background: i === 1 ? ink : '#F6F5F1', color: i === 1 ? '#F4F3EE' : ink, borderRadius: 10, overflow: 'hidden' }}>
            <Box h={230}><GymPhoto variant={v as 1 | 2} /></Box>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', opacity: 0.6 }}>Programm 0{i + 1}</div>
              <div style={{ fontWeight: 800, fontSize: 32, letterSpacing: '-.03em', marginTop: 8 }}>{t as string}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 14 }}><span>ab 89 € / Monat</span><span style={{ color: i === 1 ? olive : ink }}>Mehr →</span></div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* ATELIER NORD · Architecture                                         */
/* ------------------------------------------------------------------ */
export function AtelierSite() {
  const ink = '#1E1E1C'
  return (
    <div style={{ width: 1280, background: '#F5F4F1', color: ink, fontFamily: display }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '30px 64px', fontSize: 13, letterSpacing: '.04em' }}>
        <span style={{ fontWeight: 700, letterSpacing: '.02em' }}>Atelier Nord</span>
        <div style={{ display: 'flex', gap: 40, color: '#6c6a64' }}><span style={{ color: ink }}>Projekte</span><span>Studio</span><span>Journal</span><span>Kontakt</span></div>
      </nav>
      <section style={{ padding: '90px 64px 70px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end' }}>
        <div style={{ fontSize: 13, color: '#6c6a64', lineHeight: 1.7 }}>Architektur &<br />Innenarchitektur<br />seit 2014</div>
        <h1 style={{ fontWeight: 300, fontSize: 92, lineHeight: 1.0, letterSpacing: '-.045em', margin: 0 }}>Räume, die Ruhe geben und lange bleiben.</h1>
      </section>
      <section style={{ padding: '0 64px' }}>
        <Box h={620}><ArchPhoto /></Box>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6c6a64', padding: '16px 0 0' }}><span>Haus am Hang · Wohnhaus</span><span>01 / 12</span></div>
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28, padding: '90px 64px 100px' }}>
        {[['Treppenhaus', 1, 520], ['Fassade', 2, 420], ['Lichtstudie', 3, 520]].map(([t, v, h], i) => (
          <div key={t as string} style={{ marginTop: i === 1 ? 100 : 0 }}>
            <Box h={h as number}><ArchPhoto variant={v as 1 | 2 | 3} /></Box>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginTop: 14 }}><span>{t as string}</span><span style={{ color: '#6c6a64' }}>2025</span></div>
          </div>
        ))}
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* RSV „Wehra“ Öflingen · real client draft                            */
/* ------------------------------------------------------------------ */
export function RsvSite() {
  const navy = '#0D2B52'
  const blue = '#4DA8F0'
  const cond: CSSProperties = { fontFamily: display, fontStyle: 'italic', fontWeight: 800, letterSpacing: '-.03em' }
  return (
    <div style={{ width: 1280, background: '#fff', color: '#0F1B2D', fontFamily: sans, fontSize: 17 }}>
      <header style={{ borderBottom: '1px solid #E3E7ED', padding: '16px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 66, height: 66, borderRadius: '50%', background: navy, color: '#fff', display: 'grid', placeItems: 'center', ...cond, fontSize: 20, boxShadow: `inset 0 0 0 4px ${blue}` }}>RSV</div>
          <span style={{ ...cond, fontSize: 40, color: navy }}>RSV „Wehra“ Öflingen 1902 e.V.</span>
        </div>
        <nav style={{ display: 'flex', gap: 24, fontWeight: 600, fontSize: 16, marginTop: 12, alignItems: 'center' }}>
          <span style={{ color: '#1E5AA8', borderBottom: '2px solid #1E5AA8' }}>Home</span><span>Radball</span><span>Termine</span><span>Verein</span><span>Kontakt & Anfahrt</span>
          <span style={{ marginLeft: 'auto', background: blue, color: navy, padding: '11px 18px', borderRadius: 6, fontWeight: 700 }}>Probetraining</span>
        </nav>
      </header>
      <section style={{ background: navy, color: '#fff', padding: '72px 48px 80px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <div style={{ flex: 1 }}>
          <p style={{ margin: '0 0 14px', fontWeight: 600, fontSize: 15, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8FB8E8' }}>Radsportverein seit 1902</p>
          <h1 style={{ ...cond, margin: 0, fontSize: 84, lineHeight: 0.95 }}>Radball in Öflingen.<br />Seit 1902.</h1>
          <p style={{ margin: '24px 0 0', maxWidth: 560, fontSize: 20, lineHeight: 1.5, color: '#D6E0EE' }}>Training für Kinder, Jugendliche und Aktive in der Schulsporthalle Öflingen. Neugierig? Komm freitags einfach zum Nachwuchstraining vorbei.</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
            <span style={{ background: blue, color: navy, padding: '15px 26px', borderRadius: 6, fontWeight: 700 }}>Zum Probetraining</span>
            <span style={{ border: '1.5px solid rgba(255,255,255,.5)', padding: '14px 25px', borderRadius: 6, fontWeight: 600 }}>Trainingszeiten ansehen</span>
          </div>
        </div>
        <Wheel size={330} color={blue} />
      </section>
      <section style={{ background: blue, color: navy, padding: '22px 48px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32 }}>
        {[['Training', 'Di · Mi · Fr, Schulsporthalle'], ['Nächster Heimspieltag', 'Sa, 23.01.2027'], ['Kontakt', 'radball@rsv-oeflingen.de']].map(([a, b]) => (
          <div key={a}><div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', opacity: 0.75 }}>{a}</div><div style={{ fontWeight: 600, fontSize: 18 }}>{b}</div></div>
        ))}
      </section>
      <section style={{ padding: '72px 48px 90px', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 32 }}>
        <div>
          <h2 style={{ ...cond, fontSize: 48, color: navy, margin: '0 0 20px' }}>Trainingszeiten</h2>
          <div style={{ border: '1px solid #E3E7ED', borderRadius: 10, overflow: 'hidden' }}>
            {[['Tag', 'Uhrzeit', 'Gruppe'], ['Dienstag', '19:00–20:30', 'Nachwuchs Fortgeschrittene'], ['Dienstag', '20:00–22:00', 'Aktive'], ['Mittwoch', '15:00–17:00', 'Nachwuchs alle'], ['Freitag', '18:00–19:30', 'Nachwuchs Anfänger']].map((r, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.6fr', padding: '12px 18px', background: i === 0 ? '#F3F5F8' : '#fff', borderTop: i ? '1px solid #E3E7ED' : 'none', fontWeight: i === 0 ? 700 : 400 }}>
                {r.map((c, j) => <span key={j} style={{ fontWeight: j === 0 || i === 0 ? 600 : 400 }}>{c}</span>)}
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: navy, color: '#fff', borderRadius: 12, padding: '36px 32px' }}>
          <h3 style={{ ...cond, fontSize: 40, lineHeight: 1.05, margin: 0 }}>Radball ausprobieren?</h3>
          <p style={{ color: '#D6E0EE', margin: '14px 0 28px' }}>Ein Fahrrad, ein Ball, zwei gegen zwei. Komm freitags um 18 Uhr ins Nachwuchstraining, ohne Anmeldung.</p>
          <span style={{ background: blue, color: navy, padding: '14px 24px', borderRadius: 6, fontWeight: 700 }}>So geht’s</span>
        </div>
      </section>
    </div>
  )
}
