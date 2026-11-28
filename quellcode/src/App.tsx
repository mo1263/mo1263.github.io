import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import { About, Pricing, Process, Services } from './components/Sections'
import { Contact, Footer } from './components/Contact'
import { SHOW_PRICES } from './config'

export default function App() {
  return (
    <>
      <a href="#arbeiten" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Zum Inhalt springen
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        {SHOW_PRICES && <Pricing />}
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
