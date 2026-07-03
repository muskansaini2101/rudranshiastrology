import { useState } from 'react'
import { Lock, ShieldCheck } from 'lucide-react'
import {
  CONSULTATION_OPTIONS,
  SERVICE_OPTIONS,
} from '@/data/site'

/**
 * Booking + registration form.
 *
 * Submissions are sent to Netlify Forms (form name "booking"), which the site
 * owner configures to email every submission — including the visitor's concern
 * — to Rudranshiastrology@gmail.com. See public/__forms.html for the build-time
 * skeleton that registers this form.
 *
 * PAYMENT-FIRST FLOW: the appointment is confirmed only after payment. Drop your
 * Razorpay / Instamojo checkout into `initiatePayment()` below — resolve it only
 * on a successful transaction so booking stays strictly payment-first.
 */
async function initiatePayment(_data: URLSearchParams): Promise<void> {
  // TODO: integrate Razorpay / Instamojo here.
  // Example (Razorpay): load https://checkout.razorpay.com/v1/checkout.js,
  // create an order via a Netlify Function, open rzp.open(), and resolve this
  // promise inside the `handler` success callback. Until a gateway key is
  // configured this is a no-op and the team shares the secure pay link manually.
  return Promise.resolve()
}

type Status = 'idle' | 'submitting' | 'done' | 'error'

export function BookingForm({
  onClose,
  isModal = false,
  defaultService = '',
}: {
  onClose?: () => void
  isModal?: boolean
  defaultService?: string
}) {
  const [mode, setMode] = useState(CONSULTATION_OPTIONS[0])
  const [status, setStatus] = useState<Status>('idle')

  // Ensure a passed-in service is always selectable in the dropdown.
  const serviceOptions =
    defaultService && !SERVICE_OPTIONS.includes(defaultService)
      ? [defaultService, ...SERVICE_OPTIONS]
      : SERVICE_OPTIONS

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    const body = new URLSearchParams(
      new FormData(e.currentTarget) as unknown as Record<string, string>,
    )
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      // Payment-first: confirm only after the gateway succeeds.
      await initiatePayment(body)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="text-center py-10 px-4">
        <div className="icon-badge mx-auto mb-5">
          <ShieldCheck size={28} />
        </div>
        <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--heading)' }}>
          Booking Request Received
        </h3>
        <p className="text-base mb-2" style={{ color: 'var(--body)' }}>
          Thank you for choosing Rudranshi Astrology. Your details
          have been sent to our team.
        </p>
        <p className="text-sm" style={{ color: 'var(--body-light)' }}>
          To confirm your appointment, please complete the secure payment. Our
          team will share your payment link on WhatsApp / email shortly — your
          slot is reserved only after payment.
        </p>
        {isModal && (
          <button onClick={onClose} className="btn btn-primary mt-6 px-8 py-3 rounded-full">
            Close
          </button>
        )}
      </div>
    )
  }

  return (
    <form
      name="booking"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-7"
    >
      <input type="hidden" name="form-name" value="booking" />
      <input type="hidden" name="subject" value="New Consultation Booking — Rudranshi Astrology" />
      <p className="hidden">
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      {/* Step 1 */}
      <fieldset>
        <legend className="flex items-center gap-2 mb-3 font-semibold" style={{ color: 'var(--heading)' }}>
          <span className="step-num">1</span> Personal Information
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="form-label">Full Name *</label>
            <input required type="text" name="name" placeholder="Your full name" className="form-input" />
          </div>
          <div>
            <label className="form-label">Email Address *</label>
            <input required type="email" name="email" placeholder="you@example.com" className="form-input" />
          </div>
          <div className="md:col-span-2">
            <label className="form-label">Mobile / WhatsApp *</label>
            <input required type="tel" name="phone" placeholder="+91 XXXXX XXXXX" className="form-input" />
          </div>
        </div>
      </fieldset>

      {/* Step 2 */}
      <fieldset>
        <legend className="flex items-center gap-2 mb-3 font-semibold" style={{ color: 'var(--heading)' }}>
          <span className="step-num">2</span> Birth Details
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="form-label">Date of Birth *</label>
            <input required type="date" name="dob" className="form-input" />
          </div>
          <div>
            <label className="form-label">Exact Time of Birth</label>
            <input type="time" name="tob" className="form-input" />
          </div>
          <div>
            <label className="form-label">Place of Birth *</label>
            <input required type="text" name="pob" placeholder="City, State, Country" className="form-input" />
          </div>
        </div>
      </fieldset>

      {/* Step 3 */}
      <fieldset>
        <legend className="flex items-center gap-2 mb-3 font-semibold" style={{ color: 'var(--heading)' }}>
          <span className="step-num">3</span> Select Your Service / Combo
        </legend>
        <select required name="service" className="form-input" defaultValue={defaultService}>
          <option value="" disabled>
            — Choose a service or combo —
          </option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </fieldset>

      {/* Step 4 */}
      <fieldset>
        <legend className="flex items-center gap-2 mb-3 font-semibold" style={{ color: 'var(--heading)' }}>
          <span className="step-num">4</span> Consultation Mode
        </legend>
        <div className="space-y-2">
          {CONSULTATION_OPTIONS.map((opt) => (
            <label
              key={opt}
              className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all"
              style={{
                border: `1.5px solid ${mode === opt ? 'var(--orange)' : 'var(--border)'}`,
                background: mode === opt ? '#FFF7EC' : 'transparent',
              }}
            >
              <input
                type="radio"
                name="mode"
                value={opt}
                checked={mode === opt}
                onChange={() => setMode(opt)}
                style={{ accentColor: 'var(--orange)' }}
              />
              <span className="flex-1 text-sm font-medium" style={{ color: 'var(--charcoal)' }}>
                {opt}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Concern */}
      <fieldset>
        <legend className="font-semibold mb-3" style={{ color: 'var(--heading)' }}>
          Your Concern / Question
        </legend>
        <textarea
          name="message"
          rows={3}
          placeholder="Briefly describe what you would like guidance on…"
          className="form-input"
        />
      </fieldset>

      {status === 'error' && (
        <p className="text-sm" style={{ color: 'var(--red)' }}>
          Something went wrong while submitting. Please try again or contact us
          directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn btn-primary w-full py-4 rounded-xl text-lg"
      >
        <Lock size={18} />
        {status === 'submitting' ? 'Processing…' : 'Proceed to Secure Payment'}
      </button>
      <p className="text-center text-xs" style={{ color: 'var(--body-light)' }}>
        Advance booking is mandatory. Your appointment is confirmed only after
        payment is completed.
      </p>
    </form>
  )
}
