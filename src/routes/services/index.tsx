import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, CheckCircle2, Clock, Phone } from 'lucide-react'
import { useBooking } from '@/components/BookingProvider'
import {
  COMBOS,
  CONSULTATION_MODES,
  OUR_SERVICES,
  RATE_LIST,
} from '@/data/site'

export const Route = createFileRoute('/services/')({
  component: ServicesPage,
})

const COMBO_OPTION: Record<string, string> = {
  'kundli-matching': 'Kundli Matching — ₹15,000',
  'personalized-kundali': 'Personalized Kundali (Astrology) — ₹21,000',
  numerology: 'Numerology — ₹11,000',
  'vastu-consultation': 'Vastu Consultation — ₹1,00,000',
}

function ServicesPage() {
  const { openBooking } = useBooking()

  return (
    <>
      {/* Header */}
      <section className="py-16 px-4 text-center" style={{ background: '#1A1A1A' }}>
        <p className="section-eyebrow">Our Expertise</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 text-white">Our Services</h1>
        <div className="divider" />
        <p className="mt-5 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
          From detailed Kundali analysis to Vastu audits and numerology — explore every way Rudranshi
          Astrology &amp; Vastu can guide your journey.
        </p>
      </section>

      {/* Our services grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUR_SERVICES.map(({ slug, icon: Icon, title, blurb }) => (
            <div key={slug} className="card p-7 flex flex-col">
              <div className="icon-badge mb-5">
                <Icon size={26} />
              </div>
              <h3 className="font-poppins font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm flex-1" style={{ color: 'var(--body)' }}>
                {blurb}
              </p>
              <Link
                to="/services/$serviceId"
                params={{ serviceId: slug }}
                className="inline-flex items-center gap-1.5 mt-5 font-semibold text-sm"
                style={{ color: 'var(--orange)' }}
              >
                Know More <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4" style={{ background: 'var(--grey-bg)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-eyebrow">Transparent Pricing</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Official Rate List &amp; Detailed Offerings</h2>
            <div className="divider" />
          </div>

          {/* Rate list */}
          <div className="space-y-4 mb-14">
            {RATE_LIST.map((item) => (
              <div
                key={item.name}
                className="card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <h3 className="font-poppins font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm mt-1" style={{ color: 'var(--body)' }}>
                    {item.desc}
                  </p>
                </div>
                <div className="font-poppins font-extrabold text-2xl whitespace-nowrap" style={{ color: 'var(--orange)' }}>
                  {item.price}
                </div>
              </div>
            ))}
          </div>

          {/* Consultation modes */}
          <div className="mb-16">
            <h3 className="font-poppins font-bold text-2xl mb-6 flex items-center gap-2">
              <Phone size={22} style={{ color: 'var(--orange)' }} /> Consultation Modes
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {CONSULTATION_MODES.map((m) => (
                <div key={m.name} className="card p-6 text-center">
                  <div className="font-medium mb-2" style={{ color: 'var(--charcoal)' }}>
                    {m.name}
                  </div>
                  <div className="font-poppins font-extrabold text-2xl" style={{ color: 'var(--orange)' }}>
                    {m.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Combos */}
          <div className="text-center mb-10">
            <span className="badge-discount">Best Value</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">Super Value Combo Offers</h2>
            <div className="divider" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {COMBOS.map((c) => (
              <div key={c.slug} className="combo-card card p-8 flex flex-col">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-poppins font-bold text-2xl">{c.title}</h3>
                  <div className="font-poppins font-extrabold text-3xl" style={{ color: 'var(--orange)' }}>
                    {c.price}
                  </div>
                </div>
                <ul className="space-y-2 flex-1 mb-6">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: 'var(--body)' }}>
                      <CheckCircle2 size={17} style={{ color: 'var(--orange)', marginTop: 2, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openBooking(COMBO_OPTION[c.slug] ?? '')}
                  className="btn btn-primary py-3 rounded-xl w-full"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>

          <div
            className="mt-10 p-5 rounded-xl flex items-start gap-3 text-sm"
            style={{ background: '#FFF7EC', border: '1px solid rgba(243,156,18,0.3)', color: 'var(--body)' }}
          >
            <Clock size={18} style={{ color: 'var(--orange)', flexShrink: 0, marginTop: 2 }} />
            <span>
              The Handwritten Lifetime Mahakundali requires a mandatory processing time of 15 to 21 days.
              Advance booking and payment are mandatory for all sessions.
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
