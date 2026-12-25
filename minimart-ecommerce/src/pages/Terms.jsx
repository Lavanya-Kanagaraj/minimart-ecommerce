import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Terms & Conditions</span>
      </nav>

      <h1 className="mt-6 font-serif-display text-4xl font-bold text-stone-900">
        Terms & Conditions
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Last updated: December {new Date().getFullYear()}
      </p>

      <div className="mt-8 space-y-6 rounded-3xl border border-stone-200 bg-white p-8 text-sm leading-relaxed text-stone-600">
        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing and using MiniMart, you agree to be bound by these
            Terms & Conditions. This storefront is a frontend demonstration
            experience; no real financial transactions or binding commercial
            orders are processed.
          </p>
        </section>

        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            2. Products & Pricing
          </h2>
          <p className="mt-2">
            All product descriptions, availability, and prices listed in Indian
            Rupees (₹) are for demonstration purposes. We reserve the right to
            update catalog items or pricing at any time without prior notice.
          </p>
        </section>

        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            3. Demo Orders & Checkout
          </h2>
          <p className="mt-2">
            Submitting the demo checkout form records an order summary locally
            in your browser session only. No payment is collected and no
            physical shipment is dispatched.
          </p>
        </section>

        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            4. Contact Information
          </h2>
          <p className="mt-2">
            For questions regarding these terms, reach us at{' '}
            <span className="font-medium text-stone-900">
              support@minimart.in
            </span>{' '}
            or call{' '}
            <span className="font-medium text-stone-900">+91 98765 43210</span>.
          </p>
        </section>
      </div>
    </main>
  )
}
