import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'

// Edit these two lines to change the banner. Change KEY when you write a new
// message so people who dismissed the old one see the new one.
const HEADLINE = 'Admissions open.'
const DETAIL = 'Every course starts with a free diagnostic session.'
const KEY = 'arjunova-announcement-v1'

export default function AnnouncementBar() {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) !== 'closed'
    } catch {
      return true
    }
  })

  if (!open) return null

  const close = () => {
    try {
      sessionStorage.setItem(KEY, 'closed')
    } catch {
      /* storage unavailable: just hide for this visit */
    }
    setOpen(false)
  }

  return (
    <div className="relative bg-[#1B2130] text-white">
      <div className="container-page flex items-center justify-center gap-x-4 gap-y-1 flex-wrap py-2.5 text-xs sm:text-sm">
        <p>
          <span className="font-semibold">{HEADLINE}</span>{' '}
          <span className="hidden sm:inline text-white/70">{DETAIL}</span>
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1 font-semibold text-nova hover:underline underline-offset-2"
        >
          Book a free demo <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <button
        onClick={close}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-white/60 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}