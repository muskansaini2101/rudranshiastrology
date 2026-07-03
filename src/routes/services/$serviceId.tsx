import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { BookingForm } from '@/components/BookingForm'
import { SERVICE_DETAILS } from '@/data/site'

export const Route = createFileRoute('/services/$serviceId')({
  component: ServiceDetailPage,
})

function ServiceDetailPage() {
  const { serviceId } = Route.useParams()
  const detail = SERVICE_DETAILS[serviceId]

  if (!detail) {
    return (
      <section className="py-28 px-4 text-center bg-white">
        <h1 className="text-3xl font-bold mb-4">Service not found</h1>
        <p className="mb-6" style={{ color: 'var(--body)' }}>
          The service you’re looking for doesn’t exist.
        </p>
        <Link to="/services" className="btn btn-primary px-6 py-3 rounded-full">
          Back to Services
        </Link>
      </section>
    )
  }

  const preselect = `${detail.title} — ${detail.price}`

  return (
    <>
      {/* Header */}
      <section className="py-16 px-4" style={{ background: '#1A1A1A' }}>
        <div className="max-w-5xl mx-auto">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm mb-6"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            <ArrowLeft size={16} /> Back to all services
          </Link>
          <p className="section-eyebrow">Service</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 text-white">{detail.title}</h1>
          <p className="mt-3 text-lg" style={{ color: 'rgba(255,255,255,0.75)' }}>
            {detail.tagline}
          </p>
          <div className="mt-5 inline-block font-poppins font-extrabold text-3xl" style={{ color: 'var(--orange)' }}>
            {detail.price}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Overview + features */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-lg mb-8" style={{ color: 'var(--body)' }}>
              {detail.overview}
            </p>
            <h3 className="text-xl font-bold mb-4">What’s Included</h3>
            <ul className="space-y-3">
              {detail.features.map((f) => (
                <li key={f} className="flex items-start gap-3" style={{ color: 'var(--body)' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--orange)', marginTop: 2, flexShrink: 0 }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Registration form */}
          <div className="lg:col-span-2">
            <div className="card p-6 lg:sticky lg:top-24" style={{ boxShadow: '0 18px 50px rgba(0,0,0,0.07)' }}>
              <h3 className="text-xl font-bold mb-1">Register &amp; Pay Now</h3>
              <p className="text-sm mb-5" style={{ color: 'var(--body)' }}>
                Complete your details to book this service. Your appointment is confirmed after
                secure payment.
              </p>
              <BookingForm defaultService={preselect} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
