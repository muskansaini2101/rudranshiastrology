import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/data/site'
import { useBooking } from './BookingProvider'

export function Navbar() {
  const { openBooking } = useBooking()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3 shrink-0">
          <span className="logo-badge w-11 h-11 rounded-xl flex items-center justify-center p-1.5">
            <img src="/rudranshi-logo.svg" alt="Rudranshi Astrology logo" className="w-full h-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="brand-name block text-lg">Rudranshi</span>
            <span className="brand-sub block text-[11px] uppercase tracking-wider">
              Astrology
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openBooking()}
            className="btn btn-primary hidden sm:inline-flex px-5 py-2.5 rounded-full text-sm"
          >
            Book Consultation
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden p-2"
            style={{ color: 'var(--charcoal)' }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden px-4 pb-4 flex flex-col gap-1 bg-white border-t" style={{ borderColor: 'var(--border)' }}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="nav-link py-2.5 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              openBooking()
              setMenuOpen(false)
            }}
            className="btn btn-primary py-3 rounded-full text-sm mt-3"
          >
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  )
}
