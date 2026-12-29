import { WhatsAppButton } from '../components/Button'
import { PinIcon } from '../components/Icons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SocialLinks } from '../components/SocialLinks'
import { site } from '../config/site'
import { fullLocation } from '../lib/links'

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-terracotta-dark px-6 py-16 text-center text-cream sm:px-12 sm:py-20">
            <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full border-[2.5rem] border-mustard/20" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-20 size-72 rounded-full border border-cream/20" />
            <div className="relative">
              <SectionHeading light centered eyebrow="Contact" title="Bring a little home to your table." />
              <p className="mx-auto mt-6 max-w-lg leading-relaxed text-cream/85">
                Looking for homemade pickles in Tamil Nadu or Kerala? Send us a message to ask about availability and delivery to your town.
              </p>
              {site.shippingNote && <p className="mt-3 text-sm text-cream/85">{site.shippingNote}</p>}
              <div className="mt-9 flex items-center justify-center gap-2 sm:gap-3">
                <WhatsAppButton variant="mustard" className="whitespace-nowrap max-sm:px-4" />
                <SocialLinks whatsapp={false} />
              </div>
              <p className="mt-10 flex items-center justify-center gap-2 text-sm">
                <PinIcon className="size-5 shrink-0 text-mustard" /> {fullLocation}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
