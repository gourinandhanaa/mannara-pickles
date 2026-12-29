import { useEffect, useState } from 'react'
import { Logo } from '../components/Logo'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'products', label: 'Products' },
  { id: 'contact', label: 'Contact' },
] as const

const ids = links.map((link) => link.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open ? 'bg-cream/95 shadow-[0_1px_0_rgba(31,59,44,0.1)] backdrop-blur' : ''
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={() => setOpen(false)} aria-label="MANNARA Pickles, home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className="relative py-2 text-sm font-medium text-forest after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-terracotta after:transition after:duration-300 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="relative size-11 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {[open ? 'rotate-45' : '-translate-y-1.5', open ? '-rotate-45' : 'translate-y-1.5'].map((position, index) => (
            <span key={index} className={`absolute top-1/2 left-1/2 h-0.5 w-6 -translate-x-1/2 bg-forest transition duration-300 ${position}`} />
          ))}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-forest/10 px-5 pb-6 md:hidden">
          {links.map(({ id, label }) => (
            <li key={id} className="border-b border-forest/10 last:border-0">
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl text-forest">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
