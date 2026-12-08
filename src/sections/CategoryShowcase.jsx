import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CreationImage from '../components/CreationImage'
import { Section } from '../components/ui'
import { useCatalog } from '../context/CatalogContext'

/**
 * "What we make", laid out the way Poilâne presents "Nos produits": the
 * heading and a single link on the left, and the categories as full-bleed
 * photographs on the right, each named in small capitals over the picture.
 * The last category runs the full width of the grid, as a closing banner.
 */
export default function CategoryShowcase() {
  const { categories } = useCatalog()

  return (
    <Section id="creations" className="bg-cream">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.7fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow text-caramel">Our menu</p>
          <h2 className="mt-4 text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.02] text-espresso">
            What we make
          </h2>
          <p className="mt-6 max-w-sm font-display text-[1.125rem] font-light leading-[1.7] text-cocoa/85">
            Cakes, cupcakes, cookies and treats, baked to order. Choose a favourite, or tell us
            about the one you have in mind.
          </p>
          <Link to="/creations" className="maison-link mt-9 text-espresso">
            See the full menu
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:gap-4">
          {categories.map((category, i) => {
            const wide = i === categories.length - 1 && categories.length % 2 === 1
            return (
              <motion.li
                key={category.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={wide ? 'col-span-2' : ''}
              >
                <Link
                  to={`/creations?category=${category.id}`}
                  className="group relative block overflow-hidden bg-blush"
                >
                  <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                    <CreationImage
                      photo={category.photo}
                      art={category.art}
                      flavorArt={category.flavorArt}
                      seed={`cat-${category.id}`}
                      alt={`An example of ${category.name.toLowerCase()}`}
                      className={wide ? '!aspect-[2/1] md:!aspect-[5/2]' : '!aspect-[4/5]'}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                    <h3 className="eyebrow text-[0.7rem] text-white md:text-[0.78rem]">
                      {category.name}
                    </h3>
                    <p className="mt-1 hidden font-display text-[0.95rem] font-light italic text-white/85 sm:block">
                      {category.blurb}
                    </p>
                  </div>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
