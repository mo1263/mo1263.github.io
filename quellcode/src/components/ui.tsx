import { motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Scales a fixed-width design (e.g. a 1280px mockup) to fit its container. */
export function Screen({ width, children, scrolled = 0 }: { width: number; children: ReactNode; scrolled?: number }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [m, setM] = useState({ scale: 0, travel: 0 })

  useLayoutEffect(() => {
    const o = outer.current, i = inner.current
    if (!o || !i) return
    const measure = () => {
      const scale = o.clientWidth / width
      const travel = Math.max(0, i.offsetHeight - o.clientHeight / (scale || 1))
      setM({ scale, travel })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [width])

  return (
    <div ref={outer} className="absolute inset-0 overflow-hidden">
      <div
        ref={inner}
        style={{
          width,
          transformOrigin: 'top left',
          transform: `scale(${m.scale}) translateY(${-m.travel * scrolled}px)`,
          transition: 'transform 1.8s cubic-bezier(.22,.61,.36,1)',
          visibility: m.scale ? 'visible' : 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function BrowserFrame({ url, children, className = '', dark = false }: { url: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_1px_0_rgba(23,23,23,.04),0_30px_60px_-30px_rgba(23,23,23,.28)] ring-1 ring-ink/[0.07] ${className}`}>
      <div className={`flex h-7 shrink-0 items-center gap-3 px-3 sm:h-8 ${dark ? 'bg-[#1d1d1b]' : 'bg-[#FBFAF8]'} border-b border-ink/[0.06]`}>
        <div className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-ink/[0.12]'}`} />)}
        </div>
        <div className={`mx-auto truncate rounded-full px-3 py-0.5 text-[10px] tracking-wide sm:text-[11px] ${dark ? 'bg-white/10 text-white/60' : 'bg-ink/[0.045] text-ink/50'}`}>{url}</div>
        <div className="w-[34px]" aria-hidden="true" />
      </div>
      <div className="relative flex-1">{children}</div>
    </div>
  )
}

export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[13%/6%] bg-[#161615] p-[2.6%] shadow-[0_40px_70px_-30px_rgba(23,23,23,.45)] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[11%/5%] bg-white">
        {children}
        <div className="absolute left-1/2 top-[1.6%] h-[3.3%] w-[30%] -translate-x-1/2 rounded-full bg-[#161615]" aria-hidden="true" />
      </div>
    </div>
  )
}

/** Soft fade-and-rise when a block scrolls into view. */
export function Reveal({ children, delay = 0, className = '', y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ label, title, intro, id }: { label: string; title: ReactNode; intro?: ReactNode; id?: string }) {
  return (
    <div className="grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
      <div className="eyebrow lg:col-span-3">{label}</div>
      <div className="lg:col-span-9">
        <Reveal>
          <h2 id={id} className="display text-[clamp(2.6rem,6.4vw,6rem)]">{title}</h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-mute-ink">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  )
}
