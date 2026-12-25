import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart()

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Cart</span>
      </nav>

      <h1 className="mt-6 font-serif-display text-4xl font-bold text-stone-900">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-stone-200 bg-white p-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF8F5] text-stone-400">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-serif-display text-2xl font-semibold text-stone-900">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Looks like you haven’t added anything yet.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
          >
            <span>Explore the collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                    {item.category}
                  </span>
                  <Link
                    to={`/product/${item.id}`}
                    className="block font-serif-display text-lg font-semibold text-stone-900 hover:text-[#C26D4A]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-stone-500 tabular-nums">
                    {formatPrice(item.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border border-stone-300 bg-[#FAF8F5]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="px-3 py-1.5 text-stone-600 hover:text-stone-900"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[1.75rem] text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="px-3 py-1.5 text-stone-600 hover:text-stone-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="min-w-[4.5rem] text-right font-semibold text-stone-900 tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Link
                to="/shop"
                className="text-sm font-medium text-stone-600 underline underline-offset-4 hover:text-stone-900"
              >
                Continue shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-3xl border border-stone-200 bg-white p-7">
            <h2 className="font-serif-display text-xl font-semibold text-stone-900">
              Order summary
            </h2>

            <div className="mt-6 space-y-3 border-b border-stone-200 pb-5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-medium text-stone-900 tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Demo pricing · Shipping & taxes not calculated
              </p>
            </div>

            <div className="mt-5 flex justify-between text-base font-semibold text-stone-900">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="mt-4 text-center text-xs text-stone-400">
              A simple, payment-free demo checkout.
            </p>
          </div>
        </div>
      )}
    </main>
  )
}
