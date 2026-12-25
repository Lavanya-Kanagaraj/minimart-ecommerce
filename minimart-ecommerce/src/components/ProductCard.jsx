import { Link } from 'react-router-dom'
import { Star, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition hover:border-stone-300 hover:shadow-sm">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/3] overflow-hidden bg-stone-100"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              product.badge === 'BESTSELLER'
                ? 'bg-stone-900 text-white'
                : 'bg-[#C26D4A] text-white'
            }`}
          >
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 font-serif-display text-lg font-semibold text-stone-900 transition-colors group-hover:text-[#C26D4A]"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-stone-500">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span>({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-base font-semibold text-stone-900 tabular-nums">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#C26D4A]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </article>
  )
}
