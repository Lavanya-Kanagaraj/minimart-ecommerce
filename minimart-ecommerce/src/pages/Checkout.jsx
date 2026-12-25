import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, User } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user, placeOrder } = useAuth()
  const [submittedOrder, setSubmittedOrder] = useState(null)
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
  })

  function handleSubmit(e) {
    e.preventDefault()
    const created = placeOrder({
      customer: { ...form },
      items: [...items],
      total: subtotal,
    })
    setSubmittedOrder({
      orderNumber: created.id,
      customer: created.customer,
      items: created.items,
      total: created.total,
    })
    clearCart()
  }

  if (submittedOrder) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-stone-200 bg-white p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C26D4A]">
            Demo order placed
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-bold text-stone-900">
            Thank you, {submittedOrder.customer.name}!
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Order{' '}
            <span className="font-semibold text-stone-900">
              {submittedOrder.orderNumber}
            </span>{' '}
            has been recorded in this demo session. No real payment was
            processed.
          </p>

          <div className="mt-8 rounded-2xl bg-[#FAF8F5] p-5 text-left text-sm">
            <div className="flex justify-between font-semibold text-stone-900">
              <span>Order Total</span>
              <span className="tabular-nums">
                {formatPrice(submittedOrder.total)}
              </span>
            </div>
            <p className="mt-2 text-xs text-stone-500">
              Delivery to: {submittedOrder.customer.address}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3 text-sm font-semibold text-stone-900 transition hover:bg-stone-50"
            >
              <span>Track / manage order</span>
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
            >
              <span>Continue shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/cart" className="hover:text-stone-900">
          Cart
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Checkout</span>
      </nav>

      <h1 className="mt-6 font-serif-display text-4xl font-bold text-stone-900">
        Demo Checkout
      </h1>

      {!user ? (
        <div className="mt-10 rounded-3xl border border-stone-200 bg-white p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C26D4A]">
            <User className="h-6 w-6" />
          </div>
          <p className="mt-4 font-serif-display text-xl font-semibold text-stone-900">
            Sign in required to place an order
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Log in to your MiniMart account so you can track, approve, or
            reject your order later.
          </p>
          <Link
            to="/account"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3 text-sm font-semibold text-white hover:bg-[#C26D4A]"
          >
            <span>Sign In to Continue</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-stone-200 bg-white p-12 text-center">
          <p className="font-serif-display text-xl font-semibold text-stone-900">
            Your cart is empty
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Add some items to your cart before checking out.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-[#C26D4A]"
          >
            Go to Shop
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-10 lg:grid-cols-3"
        >
          {/* Delivery Details */}
          <div className="rounded-3xl border border-stone-200 bg-white p-7 lg:col-span-2">
            <h2 className="font-serif-display text-xl font-semibold text-stone-900">
              Delivery details
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Customer name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Morgan"
                  className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="alex@example.com"
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Phone number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+1 (555) 234-5678"
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Delivery address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="123 Maple Street, Apt 4B, Portland, OR 97205"
                  className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
                />
              </div>

              <p className="text-xs text-stone-400">
                This is a frontend demo. Your details are not sent to any
                server or payment processor.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-3xl border border-stone-200 bg-white p-7">
            <h2 className="font-serif-display text-xl font-semibold text-stone-900">
              Your order
            </h2>

            <div className="mt-5 space-y-4 border-b border-stone-200 pb-5">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg object-cover bg-stone-100"
                  />
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-stone-900">{item.name}</p>
                    <p className="text-xs text-stone-500">
                      Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-stone-900 tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-between text-base font-semibold text-stone-900">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
            >
              Place Order
            </button>

            <p className="mt-4 text-center text-xs text-stone-400">
              Demo only. No payment required.
            </p>
          </div>
        </form>
      )}
    </main>
  )
}
