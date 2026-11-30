import type { CSSProperties } from 'react'

export function SvgSymbols() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="emblem" viewBox="0 0 120 120">
          <path d="M 59 17 A 40 40 0 0 0 74 57" fill="none" stroke="#143322" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 43 42 H 67 Q 66 56 55 57 Q 44 56 43 42 Z" fill="#143322" />
          <path
            d="M 67 45 Q 76 43 74 50 Q 72 55 65 54"
            fill="none"
            stroke="#143322"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M 39 58 H 71" stroke="#143322" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 56 37 C 51 31 60 27 56 19" fill="none" stroke="#B5893E" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 63 36 C 58 29 67 25 63 16" fill="none" stroke="#B5893E" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 77 36 C 84 42 83 52 74 56 C 72 46 73 40 77 36 Z" fill="#7DA239" />
          <path d="M 73 56 C 80 44 92 40 101 41 C 95 52 85 58 73 56 Z" fill="#5D8223" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </symbol>
        <symbol id="i-cart" viewBox="0 0 24 24">
          <path
            d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.5a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
          <circle cx="17" cy="20" r="1.4" fill="currentColor" />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-minus" viewBox="0 0 24 24">
          <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </symbol>
        <symbol id="i-leaf" viewBox="0 0 24 24">
          <path
            d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M5 19L13 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path
            d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-aroma" viewBox="0 0 24 24">
          <path
            d="M8 4c-2 2 2 4 0 6s2 4 0 6M12 4c-2 2 2 4 0 6s2 4 0 6M16 4c-2 2 2 4 0 6s2 4 0 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </symbol>
        <symbol id="i-gift" viewBox="0 0 24 24">
          <rect x="4" y="9" width="16" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M3 9h18v-3H3zM12 6v14M12 6c-2-3-5-3-5-1s5 1 5 1zM12 6c2-3 5-3 5-1s-5 1-5 1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="i-family" viewBox="0 0 24 24">
          <circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16.5" cy="9.5" r="2.1" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M3.5 19c.6-3 2.4-4.6 4.5-4.6s3.9 1.6 4.5 4.6M13.5 19c.4-2.2 1.6-3.4 3.2-3.4s2.8 1.2 3.2 3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="i-tea" viewBox="0 0 24 24">
          <path
            d="M4 10h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M17 11h1.5a2.5 2.5 0 0 1 0 5H17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-spice" viewBox="0 0 24 24">
          <path
            d="M6 18c4-2 8-6 12-12M8 9c1-1 2-1 3-1M11 13c1 0 2 .3 3 1M5 15l3-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="18" cy="6" r="1.6" fill="currentColor" />
        </symbol>
        <symbol id="i-nut" viewBox="0 0 24 24">
          <ellipse cx="9" cy="12" rx="5" ry="6.5" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(-25 9 12)" />
          <ellipse cx="16" cy="11" rx="4.5" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(20 16 11)" />
        </symbol>
        <symbol id="i-wa" viewBox="0 0 24 24">
          <path
            d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9 8.5c0 3 2.5 6 6 6l.8-1.2-1.8-.9-.8.7c-1-.4-2-1.4-2.4-2.4l.7-.8-.9-1.8z"
            fill="currentColor"
          />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="10.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 24 24">
          <path
            d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </symbol>
      </defs>
    </svg>
  )
}

export function Icon({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden={true}>
      <use href={`#${id}`} />
    </svg>
  )
}