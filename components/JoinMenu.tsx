'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { SOCIALS } from '@/lib/site'

// The JOIN button in the home-page hero. Recruiting is announced on Instagram and
// LinkedIn, so the button opens a small list with both. The links come from SOCIALS
// in lib/site.ts (the same ones the footer uses).

const iconProps = {
  'aria-hidden': true,
  viewBox: '0 0 24 24',
  className: 'h-5 w-5 shrink-0',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" strokeWidth={2.4} />
    </svg>
  ),
  LinkedIn: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.75v.01M11.5 16v-3.25a2.25 2.25 0 0 1 4.5 0V16M11.5 10.5V16" />
    </svg>
  ),
}

export default function JoinMenu() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  // While open: a click anywhere else, or Escape, closes it
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div
      ref={wrapRef}
      className="relative inline-block"
      // Tabbing out of the button and its links closes the list too
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-gold py-3.5 pl-10 pr-8 font-display text-sm font-medium uppercase tracking-[0.28em] text-ink shadow-[0_6px_24px_rgba(30,17,3,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#fff3d9] active:translate-y-0 active:scale-[0.98] aria-expanded:bg-[#fff3d9]"
      >
        Join
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* One row, centred under the button: the button sits near the bottom of the
          hero, so there's no room for a taller list. The outer div positions and the
          list animates (both use transform, so they can't share an element). */}
      <div className="absolute inset-x-0 top-full z-20 mt-3 flex justify-center">
        <ul
          id={listId}
          className={`${open ? 'flex' : 'hidden'} animate-fadeIn shrink-0 gap-1 rounded-lg bg-white p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.35)]`}
        >
          {SOCIALS.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-md px-3.5 py-2.5 font-display text-[13px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-stone focus-visible:bg-stone"
              >
                {ICONS[s.label]}
                <span>{s.label}</span>
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="h-3 w-3 text-ink/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path d="M5 11L11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
