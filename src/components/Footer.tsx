import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import { CONTACT } from '@/data/site'

const SOCIALS = [
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'YouTube', href: '#', Icon: Youtube },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${CONTACT.phoneRaw}`,
    Icon: Phone,
  },
]

export function Footer() {
  return (
    <footer style={{ background: '#14100A', color: 'rgba(255,255,255,0.7)' }}>
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="logo-badge w-11 h-11 rounded-xl flex items-center justify-center p-1.5">
                <img src="/rudranshi-logo.svg" alt="Rudranshi Astrology logo" className="w-full h-full object-contain" />
              </span>
              <span className="leading-tight">
                <span className="brand-name block text-lg">Rudranshi</span>
                <span className="brand-sub block text-[11px] uppercase tracking-wider">
                  Astrology
                </span>
              </span>
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Bridging Vedic wisdom with modern energy science for life clarity
              and cosmic alignment.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Anuj Dhupia', href: '/#about' },
                { label: 'Services', href: '/services' },
                { label: 'Rudranshi Shop', href: '/shop' },
                { label: 'Pricing & Combos', href: '/services#pricing' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect with us */}
          <div className="md:col-span-2" id="connect">
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Connect With Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} style={{ color: 'var(--orange)', marginTop: 2 }} />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} style={{ color: 'var(--orange)', marginTop: 2 }} />
                <a href={`tel:${CONTACT.phoneRaw}`} className="hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} style={{ color: 'var(--orange)', marginTop: 2 }} />
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>{CONTACT.address}</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 mt-6">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-6 text-center text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.45)' }}
        >
          © 2026 Rudranshi Astrology. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
