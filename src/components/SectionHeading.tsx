interface SectionHeadingProps {
  eyebrow: string
  title: string
  centered?: boolean
  light?: boolean
}

export function SectionHeading({ eyebrow, title, centered, light }: SectionHeadingProps) {
  return (
    <header className={centered ? 'mx-auto max-w-2xl text-center' : ''}>
      <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.3em] uppercase ${centered ? 'justify-center' : ''} ${light ? 'text-mustard' : 'text-terracotta'}`}>
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className={`mt-4 font-display text-4xl leading-[1.1] font-medium text-balance sm:text-5xl ${light ? 'text-cream' : 'text-forest'}`}>
        {title}
      </h2>
    </header>
  )
}
