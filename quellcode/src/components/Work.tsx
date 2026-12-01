import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AtelierSite, AurelleSite, FormSite, SundayMobile, SundaySite } from './mockups/sites'
import rsvDesktop from '../assets/shots/rsv-live.jpg'
import rsvMobile from '../assets/shots/rsv-live-mobile.jpg'
import { BrowserFrame, PhoneFrame, Reveal, Screen, SectionHead } from './ui'
import { RezepteMobile, RezepteSite } from './mockups/rezepte'

type Project = {
  id: string
  name: string
  industry: string
  tag: string
  real?: boolean
  link?: { href: string; label: string; note?: string }
  text: string
  url: string
  plate: string
  span: string
  aspect: string
  preview: (hover: boolean) => ReactNode
  full: ReactNode
}

const PROJECTS: Project[] = [
  {
    id: 'rsv', name: 'RSV „Wehra“ Öflingen', industry: 'Sportverein · Radball', tag: 'Kundenprojekt · Live', real: true, url: 'rsv-oeflingen.de',
    text: 'Die neue Website des Radballvereins aus Wehr-Öflingen ist online: Der nächste Spieltag steht automatisch auf der Startseite, dazu alle Spieltage der Saison, Mannschaften, Nachwuchs und Probetraining, eine Seite für Sponsoren sowie Impressum und Datenschutz.',
    link: { href: 'https://www.rsv-oeflingen.de/', label: 'Website ansehen' },
    plate: '#E2E6EA', span: 'lg:col-span-12', aspect: 'aspect-[4/3] md:aspect-[16/8] lg:aspect-[21/9]',
    preview: (h) => (
      <>
        <div className="absolute inset-[8%_22%_0_5%] md:inset-[9%_30%_0_8%]">
          <BrowserFrame url="rsv-oeflingen.de" className="h-full rounded-b-none"><Screen width={1280} scrolled={h ? 0.12 : 0}><img src={rsvDesktop} width={1280} alt="" className="block w-full" /></Screen></BrowserFrame>
        </div>
        <div className={`absolute right-[5%] top-[14%] w-[24%] transition-transform duration-[1.4s] ease-soft md:right-[9%] md:w-[17%] ${h ? '-translate-y-[4%]' : 'translate-y-[2%]'}`}>
          <PhoneFrame><Screen width={390} scrolled={h ? 0.15 : 0}><img src={rsvMobile} width={390} alt="" className="block w-full" /></Screen></PhoneFrame>
        </div>
      </>
    ),
    full: (
      <div className="grid gap-10">
        <BrowserFrame url="rsv-oeflingen.de"><img src={rsvDesktop} alt="Startseite von rsv-oeflingen.de am Computer" className="block w-full" /></BrowserFrame>
        <div className="mx-auto w-full max-w-[22rem]">
          <PhoneFrame><Screen width={390}><img src={rsvMobile} width={390} alt="Startseite von rsv-oeflingen.de auf dem Handy" className="block w-full" /></Screen></PhoneFrame>
        </div>
      </div>
    ),
  },
  {
    id: 'rezepte', name: 'Rezepte', industry: 'Web-App · Kochen & Planen', tag: 'Eigenes Projekt · Web-App', real: true, url: 'rezeptapp-blue.vercel.app',
    text: 'Meine eigene Rezept-App: Rezepte von Webseiten, aus Text oder per Scan importieren, nach vorhandenen Zutaten suchen, Wochenplan mit automatischer Einkaufsliste, Kochmodus und Portionsrechner.',
    link: { href: 'https://rezeptapp-blue.vercel.app/', label: 'App öffnen', note: 'privat, mit Passwort' },
    plate: '#23221F', span: 'lg:col-span-12', aspect: 'aspect-[4/3] md:aspect-[16/8] lg:aspect-[21/9]',
    preview: (h) => (
      <>
        <div className="absolute inset-[8%_22%_0_5%] md:inset-[9%_30%_0_8%]">
          <BrowserFrame dark url="rezeptapp-blue.vercel.app" className="h-full rounded-b-none"><Screen width={1280} scrolled={h ? 0.35 : 0}><RezepteSite /></Screen></BrowserFrame>
        </div>
        <div className={`absolute right-[5%] top-[14%] w-[24%] transition-transform duration-[1.4s] ease-soft md:right-[9%] md:w-[17%] ${h ? '-translate-y-[4%]' : 'translate-y-[2%]'}`}>
          <PhoneFrame><Screen width={390}><RezepteMobile page={1} /></Screen></PhoneFrame>
        </div>
      </>
    ),
    full: (
      <div className="grid gap-10">
        <FullDesktop url="rezeptapp-blue.vercel.app"><RezepteSite /></FullDesktop>
        <div className="mx-auto flex w-full max-w-[44rem] justify-center gap-6">
          <PhoneFrame className="w-1/2"><Screen width={390}><RezepteMobile /></Screen></PhoneFrame>
          <PhoneFrame className="w-1/2"><Screen width={390}><RezepteMobile page={1} /></Screen></PhoneFrame>
        </div>
      </div>
    ),
  },
  {
    id: 'aurelle', name: 'Aurelle', industry: 'Hautpflege & Beauty', tag: 'Konzeptdesign', url: 'aurelle.de',
    text: 'Ein ruhiger Onlineshop für eine Naturkosmetik-Marke. Warme Beigetöne, Serifen-Akzente und viel Raum für das Produkt.',
    plate: '#E9E1D5', span: 'lg:col-span-7', aspect: 'aspect-[5/4]',
    preview: (h) => (
      <div className="absolute inset-[7%_7%_0_7%]">
        <BrowserFrame url="aurelle.de" className="h-full rounded-b-none"><Screen width={1280} scrolled={h ? 0.42 : 0}><AurelleSite /></Screen></BrowserFrame>
      </div>
    ),
    full: <FullDesktop url="aurelle.de"><AurelleSite /></FullDesktop>,
  },
  {
    id: 'sunday', name: 'Sunday', industry: 'Café & Gastronomie', tag: 'Konzeptdesign', url: 'sunday-cafe.de',
    text: 'Eine Website für ein Nachbarschaftscafé, gedacht fürs Handy: Karte, Öffnungszeiten und Reservierung mit einem Daumen erreichbar.',
    plate: '#E7DBCB', span: 'lg:col-span-5 lg:mt-40', aspect: 'aspect-[4/5]',
    preview: (h) => (
      <div className="absolute inset-0 flex items-center justify-center gap-[5%] px-[8%]">
        <PhoneFrame className={`w-[42%] transition-transform duration-[1.4s] ease-soft ${h ? '-translate-y-[3%]' : 'translate-y-[4%]'}`}><Screen width={390}><SundayMobile /></Screen></PhoneFrame>
        <PhoneFrame className={`w-[42%] transition-transform duration-[1.4s] ease-soft ${h ? 'translate-y-[3%]' : '-translate-y-[4%]'}`}><Screen width={390}><SundayMobile page={1} /></Screen></PhoneFrame>
      </div>
    ),
    full: (
      <div className="grid gap-10">
        <FullDesktop url="sunday-cafe.de"><SundaySite /></FullDesktop>
        <div className="mx-auto flex w-full max-w-[44rem] justify-center gap-6">
          <PhoneFrame className="w-1/2"><Screen width={390}><SundayMobile /></Screen></PhoneFrame>
          <PhoneFrame className="w-1/2"><Screen width={390}><SundayMobile page={1} /></Screen></PhoneFrame>
        </div>
      </div>
    ),
  },
  {
    id: 'atelier', name: 'Atelier Nord', industry: 'Architektur & Innenarchitektur', tag: 'Konzeptdesign', url: 'ateliernord.de',
    text: 'Ultraminimal: großformatige Bilder, ein strenges Raster und eine Typografie, die sich zurücknimmt, damit die Räume sprechen.',
    plate: '#ECEBE6', span: 'lg:col-span-5', aspect: 'aspect-[4/5]',
    preview: (h) => (
      <div className="absolute bottom-0 left-[10%] right-[-30%] top-[10%]">
        <BrowserFrame url="ateliernord.de" className="h-full rounded-b-none rounded-r-none"><Screen width={1280} scrolled={h ? 0.4 : 0}><AtelierSite /></Screen></BrowserFrame>
      </div>
    ),
    full: <FullDesktop url="ateliernord.de"><AtelierSite /></FullDesktop>,
  },
  {
    id: 'form', name: 'FORM', industry: 'Fitness & Personal Training', tag: 'Konzeptdesign', url: 'form-training.de',
    text: 'Kraftvolle Bildsprache und ein klarer Weg zum Probetraining. Jede Sektion führt zur Buchung, ohne laut zu werden.',
    plate: '#E1E1DA', span: 'lg:col-span-7 lg:mt-40', aspect: 'aspect-[5/4]',
    preview: (h) => (
      <div className="absolute inset-[7%_7%_0_7%]">
        <BrowserFrame url="form-training.de" className="h-full rounded-b-none"><Screen width={1280} scrolled={h ? 0.5 : 0}><FormSite /></Screen></BrowserFrame>
      </div>
    ),
    full: <FullDesktop url="form-training.de"><FormSite /></FullDesktop>,
  },
]

/** Full-length desktop mockup scaled to the available width. */
function FullDesktop({ url, children }: { url: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [s, setS] = useState({ scale: 0, h: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      if (!box.current || !inner.current) return
      const scale = box.current.clientWidth / 1280
      setS({ scale, h: inner.current.offsetHeight * scale })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  return (
    <BrowserFrame url={url}>
      <div ref={box} style={{ height: s.h }} className="relative overflow-hidden">
        <div ref={inner} style={{ width: 1280, transform: `scale(${s.scale})`, transformOrigin: 'top left' }}>{children}</div>
      </div>
    </BrowserFrame>
  )
}

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const [hover, setHover] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24])

  return (
    <Reveal className={p.span} delay={(i % 2) * 0.08}>
      <article aria-labelledby={`p-${p.id}`}>
        <button
          type="button"
          onClick={onOpen}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }) }}
          aria-label={`${p.name} ansehen (${p.tag})`}
          className={`group relative block w-full cursor-none overflow-hidden rounded-[4px] text-left ${p.aspect}`}
          style={{ background: p.plate }}
        >
          <div ref={ref} className="absolute inset-0">
            <motion.div style={{ y }} className="absolute inset-x-0 -bottom-6 top-6 transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.025]">
              {p.preview(hover)}
            </motion.div>
          </div>
          {/* cursor label */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full bg-ink font-display text-[0.8rem] font-semibold text-paper ring-1 ring-white/25 transition-[opacity,scale] duration-300 md:flex ${hover ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
            style={{ translate: `${pos.x - 44}px ${pos.y - 44}px` }}
          >
            Ansehen ↗
          </span>
          <span className="absolute left-4 top-4 z-10 rounded-full bg-paper/90 px-3 py-1 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur md:hidden">Ansehen ↗</span>
        </button>

        <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 md:mt-6">
          <span className="pt-1.5 font-display text-[0.8rem] font-semibold text-mute-ink tabular">{String(i + 1).padStart(2, '0')}</span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h3 id={`p-${p.id}`} className="font-display text-[1.6rem] font-bold tracking-[-0.03em] md:text-[2rem]">{p.name}</h3>
              <span className={`rounded-full border px-3 py-1 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] ${p.real ? 'border-olive bg-olive/25 text-ink' : 'border-line text-mute-ink'}`}>{p.tag}</span>
            </div>
            <p className="mt-1 text-[0.92rem] text-mute-ink">{p.industry}</p>
            <p className="mt-3 max-w-[34rem] leading-relaxed">{p.text}</p>
            {p.link && (
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-display font-semibold">
                  <span className="uline">{p.link.label}</span><span className="arr-ne inline-block transition-transform duration-500 ease-soft" aria-hidden="true">↗</span>
                </a>
                {p.link.note && <span className="text-[0.85rem] text-mute-ink">{p.link.note}</span>}
              </p>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', onKey); prev?.focus() }
  }, [onClose])

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-labelledby="modal-title"
      className="fixed inset-0 z-[70] overflow-y-auto bg-paper"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
    >
      <div className="gutter sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="mx-auto flex h-[4.5rem] max-w-site items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">{p.tag} · {p.industry}</p>
            <h2 id="modal-title" className="truncate font-display text-xl font-bold tracking-[-0.03em]">{p.name}</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="btn btn-line shrink-0 !min-h-[2.75rem] !px-5">Schließen <span aria-hidden="true">✕</span></button>
        </div>
      </div>
      <motion.div className="gutter mx-auto max-w-[72rem] py-10 md:py-16" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}>
        <p className="mb-8 max-w-[40rem] text-lg leading-relaxed text-mute-ink">{p.text}</p>
        {p.full}
        <p className="mt-8 text-[0.85rem] text-mute-ink">
          {p.id === 'rezepte' ? 'Nachgebaute Ansicht der App. Die Bilder sind Illustrationen, die App selbst ist privat und mit einem Passwort geschützt.' : p.real ? 'Screenshots der Startseite, wie sie online ist (Dezember 2026).' : 'Fiktives Konzeptprojekt zur Veranschaulichung. Marke, Texte und Bilder sind frei erfunden.'}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section id="arbeiten" aria-labelledby="work-title" className="gutter mx-auto max-w-site pt-28 md:pt-40">
      <SectionHead
        id="work-title"
        label="Ausgewählte Arbeiten (06)"
        title="Ausgewählte Arbeiten"
        intro="Digitale Auftritte, gestaltet mit Absicht, Persönlichkeit und Liebe zum Detail. Ein Kundenprojekt, eine eigene Web-App und vier Konzeptdesigns für Branchen, mit denen ich gern arbeite."
      />
      <div className="mt-14 grid gap-x-10 gap-y-20 md:mt-20 lg:grid-cols-12 lg:gap-y-28">
        {PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} onOpen={() => setOpen(p)} />)}
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
