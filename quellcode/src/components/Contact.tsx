import { useState, type FormEvent } from 'react'
import { Wordmark, NAV } from './Nav'
import { LogoWordmark } from './Logo'
import { Reveal } from './ui'
import { SHOW_PRICES } from '../config'

const EMAIL = 'moritz.schubach@freenet.de'

function CopyEmail({ className = '' }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'select'>('idle')
  const onClick = () => {
    const done = () => { setState('copied'); setTimeout(() => setState('idle'), 1600) }
    const select = () => {
      const el = document.getElementById('contact-email')
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r) }
      setState('select')
    }
    try { navigator.clipboard.writeText(EMAIL).then(done, select) } catch { select() }
  }
  return (
    <button type="button" onClick={onClick} className={`rounded-full border border-ink/20 px-4 py-2 font-display text-[0.8rem] font-semibold transition-colors hover:border-ink ${className}`}>
      {state === 'copied' ? 'Kopiert' : state === 'select' ? 'Markiert' : 'Adresse kopieren'}
    </button>
  )
}

const TYPES = ['Verein', 'Handwerk', 'Café / Gastronomie', 'Beauty / Kosmetik', 'Coaching / Selbstständig', 'Anderes']
const PKGS = ['Start (ab 400 €)', 'Verein & Betrieb (ab 800 €)', 'Weiß ich noch nicht']

export function Contact() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const subject = `Nachricht über Mo.Web: ${get('type') || 'Projekt'}`
    const body = [
      `Name: ${get('name')}`,
      get('company') && `Betrieb / Verein: ${get('company')}`,
      `Art: ${get('type')}`,
      SHOW_PRICES && `Paket: ${get('pkg')}`,
      '',
      get('message'),
    ].filter((l) => typeof l === 'string').join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-[1.05rem] text-ink placeholder:text-mute focus:border-ink focus:outline-none focus:ring-0 transition-colors'

  return (
    <section id="kontakt" aria-labelledby="contact-title" className="gutter mx-auto max-w-site pt-32 md:pt-48">
      <div className="grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
        <p className="eyebrow lg:col-span-3">Kontakt</p>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 id="contact-title" className="display text-[clamp(3rem,9vw,9rem)]">
              Lassen Sie uns<br />etwas Gutes <span className="font-serif font-normal italic tracking-[-0.02em]">bauen.</span>
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:col-start-4">
          <Reveal>
            <p className="max-w-[30rem] text-xl leading-relaxed">
              Sie haben einen Betrieb, eine Idee oder ein Projekt im Kopf? Ich freue mich, davon zu hören.{SHOW_PRICES ? ' Ein Erstgespräch ist kostenlos und unverbindlich.' : ''}
            </p>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Nachricht über Mo.Web')}`} className="btn btn-dark mt-8">
              {SHOW_PRICES ? 'Projekt starten' : 'Lassen Sie uns sprechen'} <span className="arr arr-ne" aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="mt-14 border-t border-ink">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-5">
                <div className="min-w-0">
                  <dt className="eyebrow">E-Mail</dt>
                  <dd id="contact-email" className="mt-1 break-all font-display text-lg font-semibold md:text-xl">{EMAIL}</dd>
                </div>
                <CopyEmail />
              </div>
              <div className="border-b border-line py-5">
                <dt className="eyebrow">Standort</dt>
                <dd className="mt-1">Wehr (Baden) &amp; Konstanz</dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="eyebrow">Instagram</dt>
                <dd className="mt-1 text-mute-ink">Profil folgt in Kürze</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-4" delay={0.12}>
          <form onSubmit={onSubmit} className="bg-sand p-6 md:p-8" aria-labelledby="form-title">
            <h3 id="form-title" className="font-display text-xl font-bold tracking-[-0.02em]">Nachricht schreiben</h3>
            <p className="mt-1 text-[0.88rem] text-mute-ink">Optional. Öffnet eine fertige E-Mail in Ihrem Mailprogramm.</p>
            <div className="mt-6 grid gap-5">
              <label className="block"><span className="eyebrow">Name</span><input id="f-name" name="name" required autoComplete="name" className={field} placeholder="Ihr Name" /></label>
              <label className="block"><span className="eyebrow">Betrieb / Verein</span><input id="f-company" name="company" autoComplete="organization" className={field} placeholder="optional" /></label>
              <label className="block"><span className="eyebrow">Art</span>
                <select id="f-type" name="type" className={field} defaultValue={TYPES[0]}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              {SHOW_PRICES && (
                <label className="block"><span className="eyebrow">Paket</span>
                  <select id="f-pkg" name="pkg" className={field} defaultValue={PKGS[2]}>{PKGS.map((t) => <option key={t}>{t}</option>)}</select>
                </label>
              )}
              <label className="block"><span className="eyebrow">Nachricht</span><textarea id="f-message" name="message" rows={4} required className={`${field} resize-y`} placeholder="Worum geht es?" /></label>
            </div>
            <button type="submit" className="btn btn-dark mt-7 w-full justify-center">E-Mail vorbereiten <span className="arr arr-ne" aria-hidden="true">↗</span></button>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-mute-ink" aria-live="polite">
              {sent
                ? `Falls sich kein Mailprogramm geöffnet hat, schreiben Sie bitte direkt an ${EMAIL}.`
                : 'Es werden keine Daten über diese Website gespeichert oder versendet.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line md:mt-48">
      <div className="gutter mx-auto max-w-site pt-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mb-3 text-[1.7rem]"><Wordmark /></p>
            <p className="mt-1 text-mute-ink">Unabhängiges Webdesign aus Wehr (Baden)</p>
          </div>
          <nav aria-label="Fußzeile" className="md:col-span-3">
            <p className="eyebrow">Seite</p>
            <ul className="mt-3 grid gap-1.5">
              {[...NAV, { href: '#kontakt', label: 'Kontakt' }].map((n) => <li key={n.href}><a className="uline" href={n.href}>{n.label}</a></li>)}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="eyebrow">Kontakt</p>
            <ul className="mt-3 grid gap-1.5">
              <li className="break-all">{EMAIL}</li>
              <li className="text-mute-ink">Instagram folgt in Kürze</li>
              <li><a className="uline" href="#impressum" onClick={() => { const d = document.getElementById('impressum') as HTMLDetailsElement | null; if (d) d.open = true }}>Impressum</a> · <a className="uline" href="#datenschutz" onClick={() => { const d = document.getElementById('datenschutz') as HTMLDetailsElement | null; if (d) d.open = true }}>Datenschutz</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-3 text-[0.95rem]">
          <details id="impressum" className="group border-t border-line py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display font-semibold">Impressum <span className="transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary>
            <div className="mt-4 max-w-[46rem] leading-relaxed text-mute-ink">
              <p>Angaben gemäß § 5 DDG<br />Moritz Schubach<br />Mo.Web<br />Sonnhalde 16a<br />79664 Wehr</p>
              <p className="mt-3">E-Mail: {EMAIL}</p>
              {SHOW_PRICES && <p className="mt-3">Kleinunternehmer gemäß § 19 UStG, es wird keine Umsatzsteuer ausgewiesen.</p>}
              <p className="mt-3">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Moritz Schubach, Anschrift wie oben.</p>
              <p className="mt-3">Die Projekte Aurelle, Sunday, FORM und Atelier Nord sind fiktive Konzeptdesigns. Marken, Texte und Bilder darin sind frei erfunden und selbst gestaltet.</p>
            </div>
          </details>
          <details id="datenschutz" className="group border-y border-line py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display font-semibold">Datenschutzerklärung <span className="transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary>
            <div className="mt-4 grid max-w-[46rem] gap-3 leading-relaxed text-mute-ink">
              <p><strong className="text-ink">Verantwortlicher:</strong> Moritz Schubach, Anschrift siehe Impressum, {EMAIL}.</p>
              <p><strong className="text-ink">Hosting und Server-Logfiles:</strong> Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und den Browser, um die Seite auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übertragen werden. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Wie lange GitHub diese Daten speichert, regelt GitHub in seiner Datenschutzerklärung: <a className="underline" href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">docs.github.com</a>.</p>
              <p><strong className="text-ink">Kontakt per E-Mail und Anfrageformular:</strong> Das Anfrageformular speichert und versendet keine Daten. Es erstellt lediglich eine E-Mail in Ihrem eigenen Mailprogramm, die Sie selbst abschicken. Wenn Sie mir schreiben, verarbeite ich Ihre Angaben nur, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO), und lösche sie, sobald sie nicht mehr gebraucht werden und keine Aufbewahrungspflichten bestehen.</p>
              <p><strong className="text-ink">Keine Cookies, kein Tracking:</strong> Diese Website setzt keine Cookies und nutzt keine Analyse-Dienste. Schriftarten und Bilder werden vom eigenen Server geladen, es werden keine Inhalte von Drittanbietern eingebunden.</p>
              <p><strong className="text-ink">Ihre Rechte:</strong> Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch und Datenübertragbarkeit. Außerdem können Sie sich beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg beschweren.</p>
            </div>
          </details>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 pb-8 text-[0.85rem] text-mute-ink">
          <span>© 2026 Mo.Web · Moritz Schubach</span>
          <span className="font-serif text-[1.15rem] italic text-ink">Mit Absicht gestaltet.</span>
        </div>
      </div>
      <div className="gutter mx-auto max-w-site overflow-hidden pb-[3vw] text-ink/[0.07]" aria-hidden="true">
        <LogoWordmark className="mx-auto !h-auto !w-full [--logo-dot:rgba(164,184,121,.45)]" title="" />
      </div>
    </footer>
  )
}
