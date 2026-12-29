import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../config/site'

export function Products() {
  return (
    <section id="products" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading centered eyebrow="Our Products" title="The first jar from our kitchen." />
          <p className="mx-auto mt-5 max-w-xl text-center leading-relaxed text-ink/75">
            South Indian homemade pickles, starting with our Kadumanga pickle.
          </p>
        </Reveal>
        <div className="mt-14 space-y-10">
          {site.products.map((product) => (
            <Reveal key={product.id}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center font-display text-lg text-forest/70 italic">More homemade favourites to follow.</p>
      </div>
    </section>
  )
}
