import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, ShieldCheck, Sparkles } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, products } from '../data/products'

export default function Home() {
  const featured = products.slice(0, 4)

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-stone-200/80 bg-[#FAF8F5]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
              Everyday finds, extraordinary value
            </p>
            <h1 className="mt-4 font-serif-display text-4xl font-bold leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Discover Products You Love.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-600">
              Thoughtfully picked. Beautifully simple. Explore everyday
              essentials crafted to bring quiet joy to your daily routine.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-2 text-sm text-stone-600">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span>Your next favorite is waiting.</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
              alt="Curated MiniMart collection"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="border-b border-stone-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C26D4A] border border-stone-200">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif-display text-lg font-semibold text-stone-900">
                  Good things, delivered
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Fast, careful packaging so your everyday essentials arrive
                  ready to enjoy.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C26D4A] border border-stone-200">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif-display text-lg font-semibold text-stone-900">
                  Quality you’ll love
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Every item is selected for lasting materials, clean design,
                  and daily utility.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C26D4A] border border-stone-200">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif-display text-lg font-semibold text-stone-900">
                  Keep it simple
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  An uncluttered shopping experience from browsing to demo
                  checkout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
              The good stuff
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-bold text-stone-900">
              Featured Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900 hover:text-[#C26D4A]"
          >
            <span>View all products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="border-t border-stone-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
              Find your something
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-bold text-stone-900">
              Shop by Category
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const count = products.filter(
                (p) => p.category === cat.name
              ).length
              return (
                <Link
                  key={cat.name}
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F5] transition hover:border-stone-300 hover:shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif-display text-lg font-semibold text-stone-900 group-hover:text-[#C26D4A]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-stone-500">
                      {count} products
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl bg-stone-900 px-8 py-14 text-center text-white md:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E29578]">
            Less searching. More loving.
          </p>
          <h2 className="mt-3 font-serif-display text-3xl font-bold sm:text-4xl">
            Your everyday, a little better.
          </h2>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-stone-900 transition hover:bg-[#FAF8F5]"
          >
            <span>Explore the collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  )
}
