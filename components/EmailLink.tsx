'use client'

import { useEffect, useRef, useState } from 'react'
import { CONTACT_EMAIL } from '@/lib/site'

// The contact email, everywhere it appears.
//
// A plain mailto: link only works if the visitor's computer has an email program set
// up. Many don't (people who use Gmail or Outlook in the browser), and then clicking
// does nothing at all. So a click also copies the address and shows "Email address
// copied". Where an email program is set up (most phones, Outlook, Mail), it still
// opens a new message as usual.
//
// Pass children to show a label (e.g. "Contact Us") instead of the address.
export default function EmailLink({
  className,
  children,
}: Readonly<{ className?: string; children?: React.ReactNode }>) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      return // clipboard blocked (old browser or no permission): the mailto still runs
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2500)
  }

  return (
    <span className="relative inline-block">
      <a href={`mailto:${CONTACT_EMAIL}`} onClick={copy} className={className}>
        {children ?? CONTACT_EMAIL}
      </a>
      {/* Always in the page so screen readers announce the change */}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Email address ${CONTACT_EMAIL} copied` : ''}
      </span>
      {/* Outer span centres it, inner span animates (both use transform) */}
      {copied && (
        <span aria-hidden className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2">
          <span className="animate-fadeIn block whitespace-nowrap rounded-md bg-gold px-3 py-1.5 font-display text-xs font-medium uppercase tracking-[0.14em] text-ink shadow-[0_6px_18px_rgba(0,0,0,0.25)]">
            Email address copied
          </span>
        </span>
      )}
    </span>
  )
}
