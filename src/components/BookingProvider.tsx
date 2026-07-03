import { createContext, useCallback, useContext, useState } from 'react'
import { X } from 'lucide-react'
import { BookingForm } from './BookingForm'

interface BookingContextValue {
  openBooking: (service?: string) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [service, setService] = useState('')

  const openBooking = useCallback((s?: string) => {
    setService(s ?? '')
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(20,14,8,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl p-6 md:p-8"
            style={{ background: '#fff', boxShadow: '0 30px 80px rgba(0,0,0,0.3)' }}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'var(--grey-bg)', color: 'var(--charcoal)' }}
            >
              <X size={18} />
            </button>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold" style={{ color: 'var(--heading)' }}>
                Secure Your Cosmic Consultation
              </h3>
              <p className="text-sm mt-2" style={{ color: 'var(--body)' }}>
                Fill in your details to schedule your personalized session with
                Anuj Dhupia.
              </p>
            </div>
            <BookingForm onClose={close} isModal defaultService={service} />
          </div>
        </div>
      )}
    </BookingContext.Provider>
  )
}
