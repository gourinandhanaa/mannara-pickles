import type { Product } from '../config/site'
import { site } from '../config/site'
import { WhatsAppButton } from './Button'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group grid overflow-hidden rounded-[2rem] bg-cream-light shadow-[0_30px_60px_-35px_rgba(31,59,44,0.45)] ring-1 ring-forest/10 md:grid-cols-2">
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={900}
          loading="lazy"
          className="aspect-[8/9] size-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-12">
        <p className="text-xs font-semibold tracking-[0.25em] text-terracotta uppercase">{product.localName}</p>
        <h3 className="mt-3 font-display text-3xl font-medium text-forest sm:text-4xl">{product.name}</h3>
        <p className="mt-5 leading-relaxed text-ink/75">{product.description}</p>
        <dl className="mt-8 divide-y divide-forest/10 border-y border-forest/10 text-sm">
          {product.details.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-6 py-3">
              <dt className="font-medium text-forest">{label}</dt>
              <dd className={`text-right ${value ? 'text-ink' : 'text-ink/60 italic'}`}>{value || 'Ask us on WhatsApp'}</dd>
            </div>
          ))}
        </dl>
        <WhatsAppButton message={site.contact.productMessage(product.name)} className="mt-8 self-stretch sm:self-start" />
      </div>
    </article>
  )
}
