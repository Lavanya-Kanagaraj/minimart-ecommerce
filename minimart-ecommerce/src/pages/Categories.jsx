import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, products } from '../data/products'

export default function Categories() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Categories</span>
      </nav>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
          Find your something
        </p>
        <h1 className="mt-2 font-serif-display text-4xl font-bold text-stone-900">
          Shop by Category
        </h1>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length
          return (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group overflow-hidden rounded-3xl border border-stone-200 bg-white transition hover:border-stone-300 hover:shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between p-6">
                <div>
                  <h2 className="font-serif-display text-2xl font-semibold text-stone-900 group-hover:text-[#C26D4A]">
                    {cat.name}
                  </h2>
                  <p className="mt-1 text-sm text-stone-500">
                    {cat.description}
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
                    {count} products
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-[#C26D4A]" />
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
