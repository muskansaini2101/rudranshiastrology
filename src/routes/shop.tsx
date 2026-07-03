import { createFileRoute } from '@tanstack/react-router'
import { BadgeCheck, ShieldCheck } from 'lucide-react'
import { useBooking } from '@/components/BookingProvider'
import { SHOP_ITEMS } from '@/data/site'

export const Route = createFileRoute('/shop')({
  component: ShopPage,
})

function ShopPage() {
  const { openBooking } = useBooking()

  return (
    <>
      {/* Header */}
      <section className="py-16 px-4 text-center" style={{ background: '#1A1A1A' }}>
        <p className="section-eyebrow">Rudraksh &amp; Gems</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 text-white">Rudranshi Shop</h1>
        <div className="divider" />
        <p className="mt-5 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Every Rudraksh and Gemstone is personally purified, energized and calibrated to match your
          specific energetic frequency — supplied with a lab authenticity certificate.
        </p>
      </section>

      {/* Products */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOP_ITEMS.map(({ icon: Icon, title, desc, price }) => (
            <div key={title} className="card p-8 flex flex-col text-center">
              <div className="icon-badge mx-auto mb-5">
                <Icon size={28} />
              </div>
              <h3 className="font-poppins font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm flex-1" style={{ color: 'var(--body)' }}>
                {desc}
              </p>
              <div className="font-poppins font-extrabold text-xl my-4" style={{ color: 'var(--orange)' }}>
                {price}
              </div>
              <button
                onClick={() => openBooking(`Shop Enquiry — ${title}`)}
                className="btn btn-primary py-3 rounded-full w-full"
              >
                Enquire / Buy
              </button>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="max-w-4xl mx-auto mt-12 grid sm:grid-cols-2 gap-4">
          <div className="card p-5 flex items-center gap-3">
            <BadgeCheck size={26} style={{ color: 'var(--orange)' }} />
            <span className="text-sm" style={{ color: 'var(--body)' }}>
              100% authentic &amp; lab-certified products
            </span>
          </div>
          <div className="card p-5 flex items-center gap-3">
            <ShieldCheck size={26} style={{ color: 'var(--orange)' }} />
            <span className="text-sm" style={{ color: 'var(--body)' }}>
              Personally energized &amp; calibrated to your chart
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
