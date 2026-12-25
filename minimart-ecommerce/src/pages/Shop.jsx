import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, products } from '../data/products'

const FILTER_OPTIONS = ['All products', ...CATEGORIES.map((c) => c.name)]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All products'

  const [selectedCategory, setSelectedCategory] = useState(
    FILTER_OPTIONS.includes(initialCategory) ? initialCategory : 'All products'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  function handleCategoryChange(cat) {
    setSelectedCategory(cat)
    if (cat === 'All products') {
      setSearchParams({})
    } else {
      setSearchParams({ category: cat })
    }
  }

  const filteredProducts = useMemo(() => {
    let list = [...products]

    if (selectedCategory !== 'All products') {
      list = list.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'reviews') {
      list.sort((a, b) => b.reviews - a.reviews)
    }

    return list
  }, [selectedCategory, searchQuery, sortBy])

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Shop</span>
      </nav>

      {/* Header */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
          Your next favorite
        </p>
        <h1 className="mt-2 font-serif-display text-4xl font-bold text-stone-900">
          Shop the Collection
        </h1>
      </div>

      {/* Filters & Controls */}
      <div className="mt-8 flex flex-col gap-4 border-b border-stone-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-white'
                  : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full rounded-full border border-stone-200 bg-white py-2 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none sm:w-56"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 focus:border-stone-400 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="reviews">Most Reviewed</option>
          </select>
        </div>
      </div>

      {/* Result Count */}
      <p className="mt-6 text-xs font-medium text-stone-500">
        Showing {filteredProducts.length}{' '}
        {filteredProducts.length === 1 ? 'product' : 'products'}
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <p className="font-serif-display text-xl font-semibold text-stone-900">
            No products match your filter
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Try clearing your search or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              handleCategoryChange('All products')
            }}
            className="mt-6 rounded-full bg-stone-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-[#C26D4A]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}
