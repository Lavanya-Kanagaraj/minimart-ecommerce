import { Link } from 'react-router-dom'

export default function Policies() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav className="text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">Store Policies</span>
      </nav>

      <h1 className="mt-6 font-serif-display text-4xl font-bold text-stone-900">
        Store Policies
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Shipping, returns, and privacy guidelines for MiniMart.
      </p>

      <div className="mt-8 space-y-6 rounded-3xl border border-stone-200 bg-white p-8 text-sm leading-relaxed text-stone-600">
        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            Shipping Policy
          </h2>
          <p className="mt-2">
            Standard delivery across India typically takes 3–5 business days.
            Orders above ₹999 qualify for complimentary standard shipping.
          </p>
        </section>

        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            Return & Refund Policy
          </h2>
          <p className="mt-2">
            Unused items in their original packaging may be returned within 14
            days of delivery for a full refund or exchange.
          </p>
        </section>

        <section>
          <h2 className="font-serif-display text-xl font-semibold text-stone-900">
            Privacy Policy
          </h2>
          <p className="mt-2">
            We respect your privacy. Cart items are stored locally in your
            browser via <code className="text-stone-800">localStorage</code>,
            and demo checkout details are never transmitted to external servers.
          </p>
        </section>
      </div>
    </main>
  )
}
