import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, SectionHead } from './ui'
import { SHOW_PRICES } from '../config'

const LOGO_MARK = `<rect width="256" height="256" rx="56" fill="#171717"/><g transform="translate(28.0,191.0)"><path d="M17.0,0 V-70.0 A31.0,31.0 0 0 1 79.0,-70.0 V0 M79.0,-70.0 A31.0,31.0 0 0 1 141.0,-70.0 V0" fill="none" stroke="#F7F6F2" stroke-width="34"/><circle cx="185.0" cy="-15" r="15" fill="#A4B879"/></g>`

/* ------------------------------------------------------------------ */
/* Leistungen                                                          */
/* ------------------------------------------------------------------ */
const SERVICES = [
  { t: 'Webdesign', d: 'Modernes, durchdachtes Design, abgestimmt auf Ihren Betrieb und Ihre Kundschaft.', k: ['Gestaltung', 'Texte & Struktur', 'Bildauswahl'] },
  { t: 'Entwicklung', d: 'Aus dem Entwurf wird eine schnelle, funktionierende Website, die Sie selbst pflegen können.', k: ['Sauberer Code', 'Kurze Ladezeiten', 'Grund-SEO'] },
  { t: 'Relaunch', d: 'Ihre bestehende Website ist in die Jahre gekommen? Ich gebe ihr einen frischen, zeitgemäßen Auftritt.', k: ['Bestandsaufnahme', 'Neues Design', 'Umzug der Inhalte'] },
  { t: 'Für jedes Gerät', d: 'Ihre Seite sieht auf dem Handy genauso gut aus wie am großen Bildschirm.', k: ['Smartphone', 'Tablet', 'Desktop'] },
]

export function Services() {
  return (
    <section id="leistungen" aria-labelledby="services-title" className="gutter mx-auto max-w-site pt-32 md:pt-48">
      <SectionHead
        id="services-title"
        label="Leistungen"
        title={<>Was ich für Ihren <span className="text-mute">Betrieb</span> tun kann.</>}
        intro="Von der ersten Idee bis zur fertigen Website: Ich gestalte Auftritte, mit denen Ihr Betrieb so gut aussieht, wie er ist. Impressum und Datenschutz sind immer dabei."
      />
      <ul className="mt-14 border-t border-ink md:mt-20">
        {SERVICES.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.05}>
            <li className="group relative border-b border-line">
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-sand transition-transform duration-500 ease-soft group-hover:scale-y-100" aria-hidden="true" />
              <div className="relative grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10">
                <h3 className="font-display text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-none tracking-[-0.04em] transition-transform duration-500 ease-soft md:col-span-5 md:group-hover:translate-x-3">
                  {s.t}
                </h3>
                <p className="max-w-[28rem] text-[1.05rem] leading-relaxed text-mute-ink md:col-span-4">{s.d}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[0.85rem] text-mute-ink md:col-span-3 md:flex-col md:items-end md:text-right">
                  {s.k.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Preise                                                              */
/* ------------------------------------------------------------------ */
const PACKAGES = [
  { n: 'Start', p: '400', u: 'einmalig', for: 'Für Selbstständige und kleine Betriebe', items: ['bis 4 Seiten, z. B. Start, Angebot, Über uns, Kontakt', 'für Handy und PC optimiert', 'Impressum und Datenschutz', 'Einrichtung bei Ihrem Hoster'] },
  { n: 'Verein & Betrieb', p: '800', u: 'einmalig', for: 'Für Vereine und Betriebe mit mehr Inhalt', items: ['bis 8 Seiten', 'Terminliste, Galerie oder Leistungskatalog', 'auf Wunsch zweisprachig', 'Google-Eintrag und Grund-SEO', 'Einweisung, damit Sie Texte selbst ändern können'], feat: true },
  { n: 'Pflege', p: '20', u: 'pro Monat', for: 'Optional, monatlich kündbar', items: ['Änderungen an Texten und Terminen', 'Updates und Sicherheitschecks', 'Ansprechpartner bei Fragen'] },
]

export function Pricing() {
  return (
    <section id="preise" aria-labelledby="pricing-title" className="gutter mx-auto max-w-site pt-32 md:pt-48">
      <SectionHead
        id="pricing-title"
        label="Preise"
        title={<>Festpreise statt <span className="text-mute">Stundenzettel.</span></>}
        intro="Sie wissen vorher, was Ihre Website kostet. Das Erstgespräch ist kostenlos und unverbindlich."
      />
      <div className="mt-14 grid border-t border-ink md:mt-20 lg:grid-cols-3">
        {PACKAGES.map((k, i) => (
          <Reveal key={k.n} delay={i * 0.08} className={`border-b border-line py-10 lg:border-b-0 lg:px-10 lg:py-12 ${i > 0 ? 'lg:border-l' : 'lg:pl-0'} ${i === 2 ? 'lg:pr-0' : ''}`}>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{k.n}</h3>
                {k.feat && <span className="flex items-center gap-2 text-[0.8rem] text-mute-ink"><span className="h-2 w-2 rounded-full bg-olive" aria-hidden="true" />Empfohlen für Vereine</span>}
              </div>
              <p className="mt-1 text-[0.92rem] text-mute-ink">{k.for}</p>
              <p className="mt-8 flex items-baseline gap-2 font-display">
                <span className="text-[0.95rem] font-semibold text-mute-ink">ab</span>
                <span className="text-[clamp(3.6rem,6vw,5.4rem)] font-extrabold leading-none tracking-[-0.05em] tabular">{k.p}</span>
                <span className="text-[1.6rem] font-bold">€</span>
                <span className="ml-1 text-[0.9rem] text-mute-ink">{k.u}</span>
              </p>
              <ul className="mt-8 grid gap-3 border-t border-line pt-6 text-[0.98rem]">
                {k.items.map((it) => (
                  <li key={it} className="grid grid-cols-[1rem_1fr] gap-2"><span className="text-olive-deep" aria-hidden="true">—</span>{it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-[46rem] text-[0.88rem] leading-relaxed text-mute-ink">
        Domain und Hosting laufen auf Ihren Namen, meist 5 bis 10 € im Monat beim Anbieter Ihrer Wahl. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Über mich                                                           */
/* ------------------------------------------------------------------ */
const FACTS = [
  ['Standort', 'Wehr (Baden) & Konstanz'],
  ['Schwerpunkt', 'Vereine, Handwerk, kleine Betriebe'],
  ['Sprachen der Seiten', 'Deutsch, Englisch'],
  ['Rechtliches', 'Impressum & Datenschutz inklusive'],
  ['Antwortzeit', 'innerhalb von 2 Werktagen'],
  ...(SHOW_PRICES ? [['Abrechnung', 'Kleinunternehmer, ohne MwSt.']] : []),
]

export function About() {
  return (
    <section id="ueber-mich" aria-labelledby="about-title" className="mt-32 bg-sand md:mt-48">
      <div className="gutter mx-auto max-w-site py-24 md:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <p className="eyebrow lg:col-span-3">Über mich</p>
          <div className="lg:col-span-9">
            <Reveal>
              <h2 id="about-title" className="display text-[clamp(2.8rem,7.2vw,7rem)]">
                Gutes Design<br />macht den <span className="font-serif font-normal italic tracking-[-0.02em]">Unterschied.</span>
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Reveal>
              <svg viewBox="0 0 256 256" className="w-28 md:w-32" role="img" aria-label="mo.web Bildzeichen" dangerouslySetInnerHTML={{ __html: LOGO_MARK }} />
              <p className="mt-5 font-display font-bold">Moritz Schubach</p>
              <p className="text-[0.92rem] text-mute-ink">Webdesign &amp; Entwicklung</p>
            </Reveal>
          </div>
          <div className="grid gap-6 text-[1.12rem] leading-relaxed lg:col-span-5">
            <Reveal>
              <p className="text-[1.3rem] leading-snug md:text-[1.5rem]">
                Eine gute Website sollte mehr können als gut aussehen. Sie erzählt Ihre Geschichte, schafft Vertrauen und macht es Menschen leicht, mit Ihrem Betrieb in Kontakt zu kommen.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-mute-ink">
                Ich bin Moritz, komme aus Wehr in Baden und studiere Maschinenbau in Konstanz. Im Studium lerne ich, Dinge so zu planen, dass sie halten. Genauso gehe ich an Websites heran: erst klären, was die Seite leisten soll, dann sauber bauen und testen.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-mute-ink">
                Neben dem Studium arbeite ich gezielt an wenigen Projekten. So bekommt jedes Projekt feste Ansprechzeiten und eine klare, moderne Seite, die rund um die Menschen gebaut ist, die sie nutzen.
              </p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <dl className="border-t border-ink">
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,9rem)_1fr] gap-4 border-b border-ink/10 py-3.5 text-[0.95rem]">
                  <dt className="text-mute-ink">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Ablauf                                                              */
/* ------------------------------------------------------------------ */
const STEPS = [
  { t: 'Kennenlernen', d: 'Wir sprechen über Ihren Betrieb, Ihre Ziele und Ihre Kundschaft. Persönlich oder per Video.', m: 'persönlich oder per Video' },
  { t: 'Entwurf', d: 'Ich entwickle eine visuelle Richtung und gestalte eine Website, die zu Ihrem Betrieb passt.', m: 'innerhalb einer Woche' },
  { t: 'Umsetzung', d: 'Ich baue die Website für alle Geräte, mit Liebe zum Detail. Ihr Feedback fließt in zwei Korrekturrunden ein.', m: '2 Korrekturrunden' },
  { t: 'Online', d: 'Testen, feinschleifen, live stellen. Danach zeige ich Ihnen, wie Sie Inhalte selbst ändern.', m: 'mit Einweisung' },
]

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1])

  return (
    <section id="ablauf" aria-labelledby="process-title" className="gutter mx-auto max-w-site pt-32 md:pt-48">
      <SectionHead
        id="process-title"
        label="Ablauf"
        title={<>Einfacher Ablauf.<br /><span className="text-mute">Durchdachte Ergebnisse.</span></>}
      />
      <ol ref={ref} className="relative mt-14 grid gap-12 md:mt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div className="absolute left-0 right-0 top-[0.4rem] hidden h-px bg-line lg:block" aria-hidden="true" />
        <motion.div style={{ scaleX: scale }} className="absolute left-0 right-0 top-[0.4rem] hidden h-px origin-left bg-ink lg:block" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.08}>
            <li className="relative">
              <span className="relative z-10 block h-[0.85rem] w-[0.85rem] rounded-full border border-ink bg-paper" aria-hidden="true">
                {i === STEPS.length - 1 && <span className="absolute inset-[2px] rounded-full bg-olive" />}
              </span>
              <p className="mt-8 font-display text-[0.8rem] font-semibold text-mute-ink tabular">Schritt {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-display text-[2rem] font-bold tracking-[-0.035em]">{s.t}</h3>
              <p className="mt-3 max-w-[22rem] leading-relaxed text-mute-ink">{s.d}</p>
              <p className="mt-5 inline-block border-t border-ink pt-2 text-[0.85rem] font-medium">{s.m}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
