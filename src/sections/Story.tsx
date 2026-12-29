import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../config/site'

const pillars = [
  { title: 'Traditional recipes', text: 'The way South Indian kitchens have long made them.' },
  { title: 'Authentic flavours', text: 'Familiar tastes that belong next to an everyday meal.' },
  { title: 'Homemade preparation', text: 'Made as food for family is made, with time and care.' },
]

export function Story() {
  return (
    <section id="story" className="bg-forest py-24 text-cream sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <img
            src={site.images.story.src}
            alt={site.images.story.alt}
            width={800}
            height={1000}
            loading="lazy"
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading light eyebrow="Our Story" title="From a home in the hills to your table." />
          <div className="mt-8 space-y-5 leading-relaxed text-cream/80">
            <p>
              MANNARA is a small brand making homemade pickles in {site.location.town}, tucked into the {site.location.district} in{' '}
              {site.location.state}, where the hills are green and mealtimes are unhurried.
            </p>
            <p>
              For many of us, home has a taste: a spoon of pickle on the side of the plate, a jar that is opened a little too
              often, someone at the table asking for just a bit more. That is the feeling we want to put into every jar.
            </p>
            <p>We begin with traditional recipes and prepare our {site.location.town} homemade pickles with care, keeping the flavours honest.</p>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-3">
            {pillars.map(({ title, text }) => (
              <div key={title}>
                <dt className="font-display text-lg text-mustard">{title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-cream/70">{text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
