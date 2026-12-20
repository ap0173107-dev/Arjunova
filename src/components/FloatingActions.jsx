import React, { useEffect, useState } from 'react'
import { MessageCircle, ArrowUp } from 'lucide-react'

const WHATSAPP = `https://wa.me/919875544837?text=${encodeURIComponent(
  "Hi! I'd like to know more about Arjunova's courses."
)}`

// WhatsApp sits bottom-left; back-to-top sits bottom-right, above the chat bubble.
// If it overlaps your chat bubble, raise "bottom-24" to "bottom-28".
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Arjunova on WhatsApp"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-[#0B2A16] font-semibold px-4 py-3 shadow-lg shadow-black/25 hover:brightness-105 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">WhatsApp us</span>
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-24 right-6 z-40 w-10 h-10 rounded-full glass grid place-items-center text-ink transition-all duration-200 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  )
}