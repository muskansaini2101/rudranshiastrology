import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Compass, Quote, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { useBooking } from '@/components/BookingProvider'
import { BookingForm } from '@/components/BookingForm'
import {
  CORE_PILLARS,
  JOURNAL,
  STATS,
  TESTIMONIALS,
  ZODIAC_SIGNS,
} from '@/data/site'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <BookingSection />
      <About />
      <Pillars />
      <Stats />
      <Horoscope />
      <Testimonials />
      <Journal />
      <Contact />
    </>
  )
}

/* ── Hero ──────────────────────────────────────────────────── */
function Hero() {
  const { openBooking } = useBooking()
  return (
    <section id="home" className="relative overflow-hidden min-h-[88vh] flex items-center">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="/anuj-dhupia.jpeg"
      >
        <source src="/hero-astrology.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-24 text-center animate-fade-in-up">
        <span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'rgba(243,156,18,0.15)', color: '#FFC04D', border: '1px solid rgba(243,156,18,0.4)' }}
        >
          <Sparkles size={14} /> Ancient Vedic Wisdom · Modern Energy Science
        </span>

        <h1 className="font-poppins font-extrabold text-4xl md:text-6xl leading-tight mb-6 text-white">
          Align Your Stars.{' '}
          <span className="text-orange-gradient">Energize Your Space.</span>{' '}
          Transform Your Life.
        </h1>

        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-9" style={{ color: 'rgba(255,255,255,0.82)' }}>
          Welcome to <strong style={{ color: '#FFC04D' }}>Rudranshi Astrology</strong>, a
          premium spiritual sanctuary led by renowned astrologer{' '}
          <strong style={{ color: '#fff' }}>Anuj Dhupia</strong>. Experience the synthesis of ancient
          Vedic wisdom and cutting-edge energy science.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => openBooking()} className="btn btn-primary px-9 py-4 rounded-full text-lg">
            Book Your Consultation Now <ArrowRight size={18} />
          </button>
          <a href="/services" className="btn btn-secondary px-9 py-4 rounded-full text-lg">
            Explore Services
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-12">
          {['15+ Years Experience', 'PIP/GDV Aura Technology', '100% Authentic Remedies', 'Non-Destructive Vastu'].map(
            (b) => (
              <div key={b} className="flex items-center gap-2 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
                <Star size={14} style={{ color: 'var(--orange)' }} /> {b}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

/* ── Instant booking section ──────────────────────────────── */
function BookingSection() {
  return (
    <section id="booking" className="py-20 px-4" style={{ background: 'var(--grey-bg)' }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="section-eyebrow">Instant Booking</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Secure Your Cosmic Consultation</h2>
          <div className="divider" />
          <p className="mt-5" style={{ color: 'var(--body)' }}>
            Fill in your details below to schedule your personalized session with Anuj Dhupia. Advance
            booking is mandatory for all sessions.
          </p>
        </div>
        <div className="card p-6 md:p-10" style={{ boxShadow: '0 18px 50px rgba(0,0,0,0.07)' }}>
          <BookingForm />
        </div>
      </div>
    </section>
  )
}

/* ── About Anuj Dhupia ─────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow">The Guide</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Meet <span className="text-orange-gradient">Anuj Dhupia</span>
          </h2>
          <div className="divider" />
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <img
                src="/anuj-dhupia.jpeg"
                alt="Anuj Dhupia, astrologer and Vastu consultant"
                className="w-72 h-96 object-cover rounded-2xl"
                style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.18)' }}
              />
              <div
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-center whitespace-nowrap"
                style={{ background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }}
              >
                <div className="font-poppins font-bold" style={{ color: 'var(--heading)' }}>
                  Anuj Dhupia
                </div>
                <div className="text-xs" style={{ color: 'var(--orange)' }}>
                  Astrologer · Vastu Consultant · Energy Auditor
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 mt-8 md:mt-0">
            <div className="space-y-5 text-lg" style={{ color: 'var(--body)' }}>
              <p>
                Anuj Dhupia is a visionary astrologer, Vastu consultant, and energy auditor dedicated to
                guiding souls toward their highest potential. Through{' '}
                <strong style={{ color: 'var(--heading)' }}>Rudranshi Astrology</strong>, he blends
                deep Vedic astrological principles, accurate numerology, and modern{' '}
                <strong style={{ color: 'var(--orange)' }}>PIP/GDV Aura Scanning technology</strong> to provide
                profound clarity.
              </p>
              <p>
                Whether you are seeking solutions for your career, relationships, finances, health, or
                seeking to align the energy of your living and working spaces, he offers highly
                personalized, non-destructive, and result-oriented remedies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-7">
              {['Vedic Astrology', 'Numerology', 'Vastu Shastra', 'Aura Scanning', 'Gemstone & Rudraksh'].map(
                (t) => (
                  <span
                    key={t}
                    className="px-4 py-2 rounded-full text-sm font-medium"
                    style={{ background: '#FFF3E0', color: '#B9601A' }}
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Core pillars ─────────────────────────────────────────── */
function Pillars() {
  return (
    <section id="pillars" className="py-20 px-4" style={{ background: 'var(--grey-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Main Pillars of Guidance</h2>
          <div className="divider" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-7 text-center">
              <div className="icon-badge mx-auto mb-5">
                <Icon size={26} />
              </div>
              <h3 className="font-poppins font-semibold text-lg mb-3">{title}</h3>
              <p className="text-sm" style={{ color: 'var(--body)' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Stats ────────────────────────────────────────────────── */
function Stats() {
  return (
    <section className="py-16 px-4" style={{ background: 'linear-gradient(120deg, #F39C12, #FF9900)' }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="font-poppins font-extrabold text-4xl md:text-5xl text-white">{s.num}</div>
            <div className="mt-1 font-medium" style={{ color: 'rgba(255,255,255,0.9)' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Horoscope ────────────────────────────────────────────── */
function Horoscope() {
  return (
    <section id="horoscope" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow">Daily Cosmic Guidance</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Today’s Horoscope</h2>
          <div className="divider" />
          <p className="mt-5 max-w-2xl mx-auto" style={{ color: 'var(--body)' }}>
            Choose your Rashi to discover the planetary influences shaping your day, and request a
            personalized reading for deeper clarity.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {ZODIAC_SIGNS.map((sign) => (
            <div key={sign.name} className="card p-5 text-center">
              <div className="text-3xl mb-1" style={{ color: 'var(--orange)' }} aria-hidden>
                {sign.symbol}
              </div>
              <div className="font-poppins font-semibold">{sign.name}</div>
              <div className="text-xs" style={{ color: 'var(--body-light)' }}>
                {sign.hindi}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Testimonials ─────────────────────────────────────────── */
function Testimonials() {
  return (
    <section className="py-20 px-4" style={{ background: 'var(--grey-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow">Voices of Trust</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">What Our Clients Say</h2>
          <div className="divider" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-7">
              <Quote className="quote-mark" size={36} />
              <p className="mt-2 mb-6 text-base" style={{ color: 'var(--body)' }}>
                “{t.text}”
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-poppins font-bold"
                  style={{ background: '#FFF3E0', color: 'var(--orange)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-poppins font-semibold text-sm" style={{ color: 'var(--heading)' }}>
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--body-light)' }}>
                    {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Journal ──────────────────────────────────────────────── */
function Journal() {
  return (
    <section id="journal" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow">My Journal</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Insights &amp; Reflections</h2>
          <div className="divider" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {JOURNAL.map((post) => (
            <article key={post.title} className="card overflow-hidden">
              <div
                className="h-40 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #FFF3E0, #FFE2B8)' }}
              >
                <Compass size={48} style={{ color: 'var(--orange)' }} />
              </div>
              <div className="p-6">
                <div className="text-xs mb-2 font-medium" style={{ color: 'var(--orange)' }}>
                  {post.date}
                </div>
                <h3 className="font-poppins font-semibold text-lg mb-2">{post.title}</h3>
                <p className="text-sm" style={{ color: 'var(--body)' }}>
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Contact ──────────────────────────────────────────────── */
function Contact() {
  const { openBooking } = useBooking()
  return (
    <section id="contact" className="py-20 px-4" style={{ background: '#1A1A1A' }}>
      <div className="max-w-3xl mx-auto text-center">
        <ShieldCheck size={40} className="mx-auto mb-4" style={{ color: 'var(--orange)' }} />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Begin Your Cosmic Journey</h2>
        <p className="mt-4 mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Connect with Anuj Dhupia today for a life-transforming consultation. Find all our contact
          details below in the footer.
        </p>
        <button onClick={() => openBooking()} className="btn btn-primary px-10 py-4 rounded-full text-lg">
          Book Your Consultation Now <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}
