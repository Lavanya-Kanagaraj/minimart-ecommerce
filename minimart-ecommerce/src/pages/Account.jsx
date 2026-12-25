import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  LogOut,
  Package,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'

const STATUS_STYLES = {
  Pending: {
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: Clock,
  },
  Approved: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  Rejected: {
    badge: 'bg-red-50 text-red-700 border-red-200',
    icon: XCircle,
  },
}

export default function Account() {
  const { user, orders, login, logout, updateOrderStatus } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('customer')

  function handleLogin(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    login({ name, email, role })
  }

  const visibleOrders = user
    ? user.role === 'admin'
      ? orders
      : orders.filter((o) => o.userEmail === user.email)
    : []

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Account</span>
      </nav>

      {!user ? (
        <div className="mx-auto mt-10 max-w-md rounded-3xl border border-stone-200 bg-white p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C26D4A]">
            <User className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif-display text-3xl font-bold text-stone-900">
            Sign in to MiniMart
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Log in to place orders, track order status, or manage approvals.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                Full name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                Email address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@example.com"
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                Account role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F5] px-4 py-3 text-sm text-stone-900 focus:border-stone-500 focus:outline-none"
              >
                <option value="customer">Customer (Place & track orders)</option>
                <option value="admin">Store Admin (Approve / reject orders)</option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C26D4A]"
            >
              Sign In
            </button>
          </form>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Profile Header */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-stone-200 bg-white p-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white">
                <User className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="font-serif-display text-2xl font-bold text-stone-900">
                    {user.name}
                  </h1>
                  <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C26D4A] border border-stone-200">
                    {user.role === 'admin' ? 'Store Admin' : 'Customer'}
                  </span>
                </div>
                <p className="text-sm text-stone-500">{user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 hover:text-stone-900"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Orders Section */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl font-bold text-stone-900">
                {user.role === 'admin' ? 'All Store Orders' : 'Your Orders'}
              </h2>
              <span className="text-xs font-medium text-stone-500">
                {visibleOrders.length}{' '}
                {visibleOrders.length === 1 ? 'order' : 'orders'}
              </span>
            </div>

            {visibleOrders.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-12 text-center">
                <Package className="mx-auto h-10 w-10 text-stone-300" />
                <p className="mt-3 font-serif-display text-xl font-semibold text-stone-900">
                  No orders yet
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  When you place an order, you can track and manage it here.
                </p>
                <Link
                  to="/shop"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-[#C26D4A]"
                >
                  <span>Start shopping</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {visibleOrders.map((order) => {
                  const style =
                    STATUS_STYLES[order.status] || STATUS_STYLES.Pending
                  const StatusIcon = style.icon
                  return (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-stone-200 bg-white p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
                        <div>
                          <p className="text-sm font-semibold text-stone-900">
                            Order {order.id}
                          </p>
                          <p className="text-xs text-stone-500">
                            {new Date(order.createdAt).toLocaleString()} ·{' '}
                            {order.customer.name} ({order.customer.email})
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}
                          >
                            <StatusIcon className="h-3.5 w-3.5" />
                            <span>{order.status}</span>
                          </span>
                          <span className="text-base font-semibold text-stone-900 tabular-nums">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="space-y-1 text-sm text-stone-600">
                          {order.items.map((item) => (
                            <p key={item.id}>
                              {item.quantity}× {item.name} —{' '}
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          ))}
                          <p className="pt-1 text-xs text-stone-400">
                            Delivery: {order.customer.address} ·{' '}
                            {order.customer.phone}
                          </p>
                        </div>

                        {order.status === 'Pending' && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateOrderStatus(order.id, 'Approved')
                              }
                              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Approve</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateOrderStatus(order.id, 'Rejected')
                              }
                              className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
