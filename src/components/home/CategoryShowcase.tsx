import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { categories } from '@/data/categories'

export function CategoryShowcase() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <Container>
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-fluid-3xl text-neutral-800">Shop by Category</h2>
          <p className="text-neutral-500 mt-2 text-fluid-base">Everything you need for successful poultry farming</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-neutral-100 block"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display font-bold text-white text-xl">{cat.name}</h3>
                <p className="text-neutral-300 text-sm mt-1 line-clamp-2">{cat.description}</p>
                <span className="inline-flex items-center gap-1 text-brand-400 font-semibold text-sm mt-3 group-hover:gap-2 transition-all">
                  Shop now →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
