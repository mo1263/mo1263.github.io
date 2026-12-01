import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { AurelleSite, SundayMobile } from './mockups/sites'
import { BrowserFrame, PhoneFrame, Screen } from './ui'
import rsvDesktop from '../assets/shots/rsv-live.jpg'
import { SHOW_PRICES } from '../config'

const ease = [0.22, 0.61, 0.36, 1] as const

function Line({ children, i, className = '' }: { children: React.ReactNode; i: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])
  const yFront = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110])
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -190])

  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  })

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="gutter mx-auto max-w-site pt-[calc(4.5rem+2.5rem)] md:pt-[calc(4.5rem+4rem)]">
      <motion.div {...fade(0)} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
        <p className="eyebrow">Unabhängiges Webdesign · Wehr (Baden)</p>
        <p className="eyebrow hidden sm:block">Hochrhein &amp; Bodensee{SHOW_PRICES ? ' · Festpreise ab 400 €' : ''}</p>
      </motion.div>

      <h1 id="hero-title" className="display mt-8 text-[clamp(3rem,8.6vw,8.4rem)] md:mt-12">
        <Line i={0}>Websites,</Line>
        <Line i={1}>
          die auffallen<span className="relative ml-[0.04em] inline-block h-[0.17em] w-[0.17em] translate-y-[-0.02em] rounded-full bg-olive align-baseline" aria-hidden="true" />
          <span className="sr-only">.</span>
        </Line>
        <Line i={2} className="text-mute">Und funktionieren.</Line>
      </h1>

      <div className="mt-10 grid gap-12 pb-16 md:mt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="flex flex-col gap-8 lg:col-span-4 lg:pt-2">
          <motion.p {...fade(0.5)} className="max-w-[26rem] text-lg leading-relaxed text-mute-ink md:text-xl">
            Durchdachte Websites für kleine Betriebe, Vereine und Selbstständige, die einen besseren ersten Eindruck machen wollen.
          </motion.p>
          <motion.div {...fade(0.6)} className="flex flex-wrap gap-3">
            <a href="#arbeiten" className="btn btn-dark">Arbeiten ansehen <span className="arr arr-s" aria-hidden="true">↓</span></a>
            <a href="#kontakt" className="btn btn-line">{SHOW_PRICES ? 'Projekt starten' : 'Kontakt aufnehmen'} <span className="arr arr-ne" aria-hidden="true">↗</span></a>
          </motion.div>
          <motion.p {...fade(0.7)} className="flex items-center gap-3 text-[0.9rem] text-mute-ink">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-olive" />
            </span>
            {SHOW_PRICES ? 'Verfügbar für neue Projekte · 2 Plätze zum Einführungspreis' : 'Nimmt neue Projekte an · Antwort innerhalb von 2 Werktagen'}
          </motion.p>
        </div>

        {/* collage of concept previews */}
        <div className="relative lg:col-span-8" aria-hidden="true">
          <div className="relative mx-auto aspect-[16/11.5] w-full max-w-[52rem]">
            <motion.div style={{ y: yBack }} className="absolute right-0 top-0 w-[62%]" {...fade(0.55)}>
              <BrowserFrame url="rsv-oeflingen.de" className="aspect-[16/11]">
                <Screen width={1280}><img src={rsvDesktop} width={1280} alt="" className="block w-full" /></Screen>
              </BrowserFrame>
            </motion.div>
            <motion.div style={{ y: yFront }} className="absolute bottom-[4%] left-[6%] w-[64%]" {...fade(0.7)}>
              <BrowserFrame url="aurelle.de" className="aspect-[16/10.5]">
                <Screen width={1280}><AurelleSite /></Screen>
              </BrowserFrame>
            </motion.div>
            <motion.div style={{ y: yPhone }} className="absolute bottom-[-6%] right-[6%] w-[20%]" {...fade(0.85)}>
              <PhoneFrame><Screen width={390}><SundayMobile /></Screen></PhoneFrame>
            </motion.div>
          </div>
          <p className="mt-16 text-right text-[0.78rem] tracking-wide text-mute-ink md:mt-20">Kundenprojekt RSV Öflingen (live) · Konzeptdesigns Aurelle und Sunday</p>
        </div>
      </div>

      {/* audience ticker */}
      <div className="relative -mx-[max(1.25rem,env(safe-area-inset-left,0px))] overflow-hidden border-y border-line py-4 md:mx-0">
        <div className="flex w-max animate-[ticker_48s_linear_infinite] whitespace-nowrap font-display text-[0.95rem] font-semibold text-mute-ink motion-reduce:animate-none">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10 pr-10" aria-hidden={k === 1}>
              {['Cafés & Restaurants', 'Handwerksbetriebe', 'Sportvereine', 'Beauty & Kosmetik', 'Coaches', 'Praxen', 'Start-ups', 'Läden vor Ort', 'Kreative'].map((t) => (
                <span key={t} className="flex items-center gap-10">{t}<span className="h-1 w-1 rounded-full bg-olive" /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
