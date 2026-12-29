import { ButtonLink, WhatsAppButton } from '../components/Button'
import { PinIcon } from '../components/Icons'
import { site } from '../config/site'
import { fullLocation } from '../lib/links'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:flex lg:min-h-[46rem] lg:items-center lg:pb-24">
      <div aria-hidden="true" className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-mustard/15 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-rise text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-terracotta uppercase">
            <PinIcon className="size-4" /> Homemade in {site.location.town}, {site.location.district}
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,5.5rem)] leading-[1] font-medium tracking-tight text-balance text-forest">
            A Little Jar <em className="font-normal text-terracotta">of Home.</em>
          </h1>
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-ink/75 lg:mx-0">
            Authentic homemade flavours, crafted with love in the hills of {site.location.town}.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink href="#products">
              Explore Our Pickles <span aria-hidden="true">→</span>
            </ButtonLink>
            <WhatsAppButton variant="outline">Say hello</WhatsAppButton>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[50%_50%_2rem_2rem/41.67%_41.67%_2rem_2rem] border border-mustard sm:translate-x-5 sm:translate-y-5" />
          <img
            src={site.images.hero.src}
            alt={site.images.hero.alt}
            width={800}
            height={960}
            fetchPriority="high"
            className="relative aspect-[5/6] w-full rounded-[50%_50%_2rem_2rem/41.67%_41.67%_2rem_2rem] object-cover"
          />
          <figcaption className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-forest px-6 py-3 text-xs font-medium tracking-wide whitespace-nowrap text-cream shadow-xl">
            <span className="sr-only">{fullLocation}. </span>Our first jar: <span className="text-mustard">Kadumanga</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
