import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Menu, X, Check, MapPin, Phone, Mail, Instagram, Facebook, Twitter, User } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Layout({ children }) {
  const { itemCount, toast } = useCart()
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-stone-900' : 'text-stone-500 hover:text-stone-900'
    }`

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
      {/* Top Announcement Bar */}
      <div className="bg-stone-900 px-4 py-2 text-center text-xs tracking-wide text-stone-200">
        <span>A little something for your everyday.</span>
        <span className="mx-2 text-stone-500">·</span>
        <Link to="/shop" className="underline underline-offset-4 hover:text-white">
          Discover your next favorite
        </Link>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="font-serif-display text-2xl font-bold tracking-tight text-stone-900"
          >
            MiniMart<span className="text-[#C26D4A]">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>
            <NavLink to="/categories" className={navLinkClass}>
              Categories
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/account"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-900 transition hover:border-stone-400 hover:bg-stone-50"
            >
              <User className="h-4 w-4 text-[#C26D4A]" />
              <span>{user ? user.name.split(' ')[0] : 'Account'}</span>
            </Link>

            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-900 transition hover:border-stone-400 hover:bg-stone-50"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
              <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#C26D4A] px-1.5 text-xs font-semibold text-white tabular-nums">
                {itemCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-stone-700 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="border-t border-stone-200 bg-[#FAF8F5] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                Shop
              </NavLink>
              <NavLink
                to="/categories"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                Categories
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1">{children}</div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C26D4A]">
            <Check className="h-3.5 w-3.5 text-white" />
          </span>
          <span>{toast}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Link
                to="/"
                className="font-serif-display text-2xl font-bold tracking-tight text-stone-900"
              >
                MiniMart<span className="text-[#C26D4A]">.</span>
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-500">
                Good finds. Better everyday. Thoughtfully selected essentials,
                all in one place.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition hover:border-stone-400 hover:text-stone-900"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition hover:border-stone-400 hover:text-stone-900"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition hover:border-stone-400 hover:text-stone-900"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link to="/" className="hover:text-stone-900">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-stone-900">
                    Shop all products
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="hover:text-stone-900">
                    Categories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Legal & Shopping
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link to="/cart" className="hover:text-stone-900">
                    Shopping cart
                  </Link>
                </li>
                <li>
                  <Link to="/checkout" className="hover:text-stone-900">
                    Demo checkout
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-stone-900">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/policies" className="hover:text-stone-900">
                    Store Policies
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-stone-600">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C26D4A]" />
                  <span>
                    42 MG Road, Indiranagar, Bengaluru, Karnataka 560038
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C26D4A]" />
                  <a href="tel:+919876543210" className="hover:text-stone-900">
                    +91 98765 43210
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C26D4A]" />
                  <a
                    href="mailto:support@minimart.in"
                    className="hover:text-stone-900"
                  >
                    support@minimart.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-stone-200 pt-8 text-xs text-stone-500 sm:flex-row sm:items-center">
            <p>A frontend shopping experience. No real payments or orders.</p>
            <p>© {new Date().getFullYear()} MiniMart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
