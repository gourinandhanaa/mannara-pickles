import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Navbar } from './sections/Navbar'
import { Products } from './sections/Products'
import { Story } from './sections/Story'
import { Why } from './sections/Why'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-full bg-forest px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Products />
        <Story />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
