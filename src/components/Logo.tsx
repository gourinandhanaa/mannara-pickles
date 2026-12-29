import { site } from '../config/site'

export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return <img src="/favicon.svg" alt="" className={className} />
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-semibold tracking-[0.18em] ${light ? 'text-cream' : 'text-forest'}`}>
          {site.shortName}
        </span>
        <span className={`mt-1 text-[0.62rem] font-medium tracking-[0.42em] uppercase ${light ? 'text-mustard' : 'text-terracotta'}`}>
          Pickles
        </span>
      </span>
    </span>
  )
}
