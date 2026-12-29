import { Logo } from '../components/Logo'
import { SocialLinks } from '../components/SocialLinks'
import { site } from '../config/site'
import { fullLocation } from '../lib/links'

export function Footer() {
  return (
    <footer className="bg-forest-dark py-14 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <Logo light />
          <p className="mt-4 font-display text-lg text-cream/80 italic">{site.tagline}</p>
        </div>
        <SocialLinks />
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-cream/10 px-5 pt-6 text-center text-xs text-cream/60 sm:px-8">
        © {new Date().getFullYear()} {site.name} · {fullLocation}
      </p>
    </footer>
  )
}
