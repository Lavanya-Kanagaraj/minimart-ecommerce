import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { formatPrice, products } from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="font-serif-display text-3xl font-bold text-stone-900">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          We couldn’t find the item you’re looking for.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-[#C26D4A]"
        >
          Back to Shop
        </Link>
      </main>
    )
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-stone-900">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">{product.name}</span>
      </nav>

      {/* Product Detail */}
      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
            {product.category}
          </span>
          <h1 className="mt-2 font-serif-display text-3xl font-bold text-stone-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-stone-500">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>Sample customer rating ({product.reviews})</span>
          </div>

          <p className="mt-5 text-2xl font-semibold text-stone-900 tabular-nums">
            {formatPrice(product.price)}
          </p>

          <p className="mt-4 leading-relaxed text-stone-600">
            {product.description}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available in the sample collection
          </p>

          {/* Quantity & Add to Cart */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-stone-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-3.5 py-2.5 text-stone-600 hover:text-stone-900"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="px-3.5 py-2.5 text-stone-600 hover:text-stone-900"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                Add to Cart — {formatPrice(product.price * quantity)}
              </span>
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs text-stone-500">
            <Link
              to="/cart"
              className="font-medium text-stone-900 underline underline-offset-4 hover:text-[#C26D4A]"
            >
              View your cart
            </Link>
            <span>Demo storefront · No real payment</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-stone-200 pt-14">
        <h2 className="font-serif-display text-2xl font-bold text-stone-900">
          You might also love
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  )
}
