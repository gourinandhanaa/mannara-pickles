import { HillsIcon, HomeIcon, JarIcon, LeafIcon } from '../components/Icons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../config/site'

const reasons = [
  { icon: JarIcon, title: 'Traditional flavours', text: 'Tastes you recognise from family meals.' },
  { icon: HomeIcon, title: 'Homemade preparation', text: 'Prepared the homemade way, not mass-market style.' },
  { icon: LeafIcon, title: 'South Indian at heart', text: 'Inspired by the food traditions of South India.' },
  { icon: HillsIcon, title: `Made in ${site.location.town}`, text: `From our home in ${site.location.town}, ${site.location.district}.` },
]

export function Why() {
  return (
    <section aria-label="Why MANNARA" className="border-y border-forest/10 bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading centered eyebrow="Why MANNARA" title="Simple things, done the homely way." />
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal delay={index * 90} className="h-full">
                <div className="group h-full rounded-t-[6rem] rounded-b-3xl bg-cream px-6 pt-12 pb-9 text-center ring-1 ring-forest/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl motion-reduce:hover:translate-y-0">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-mustard/20 text-terracotta transition duration-300 group-hover:bg-forest group-hover:text-mustard">
                    <Icon className="size-8" />
                  </span>
                  <h3 className="mt-6 font-display text-xl text-forest">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
