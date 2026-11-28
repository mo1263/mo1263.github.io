import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { SHOW_PRICES } from '../config'
import { LogoWordmark } from './Logo'

export const NAV = [
  { href: '#arbeiten', label: 'Arbeiten' },
  { href: '#leistungen', label: 'Leistungen' },
  ...(SHOW_PRICES ? [{ href: '#preise', label: 'Preise' }] : []),
  { href: '#ueber-mich', label: 'Über mich' },
]

export function Wordmark({ className = '' }: { className?: string }) {
  return <LogoWordmark className={className} />
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const ids = NAV.map((n) => n.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
      style={{ top: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="gutter mx-auto grid h-[4.5rem] max-w-site grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="justify-self-start py-2 text-[1.45rem]" aria-label="mo.web, zum Seitenanfang" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>

        <nav aria-label="Hauptmenü" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-paper/70 p-1">
            {NAV.map((n) => {
              const on = active === n.href.slice(1)
              return (
                <li key={n.href} className="relative">
                  {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-sand" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  <a href={n.href} aria-current={on ? 'true' : undefined} className={`relative block rounded-full px-4 py-2 font-display text-[0.875rem] font-semibold transition-colors ${on ? 'text-ink' : 'text-mute-ink hover:text-ink'}`}>
                    {n.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <a href="#kontakt" className="group hidden items-center gap-1.5 font-display text-[0.92rem] font-semibold sm:inline-flex">
            <span className="uline">Kontakt</span>
            <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-soft group-hover:-translate-y-[3px] group-hover:translate-x-[3px]">↗</span>
          </a>
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="gutter h-[calc(100dvh-4.5rem)] overflow-y-auto bg-paper pb-10 pt-6 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobiles Menü">
              <ul className="border-t border-line">
                {[...NAV, { href: '#kontakt', label: 'Kontakt' }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05 }} className="border-b border-line">
                    <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5 font-display text-[2.1rem] font-bold tracking-[-0.03em]">
                      {n.label}
                      <span className="text-base text-mute" aria-hidden="true">↗</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="mt-8 text-mute-ink">moritz.schubach@freenet.de</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
