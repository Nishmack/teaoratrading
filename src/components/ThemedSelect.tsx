import { useEffect, useId, useRef, useState } from 'react'

export const INTEREST_OPTIONS = [
  'Tea Dust & Powder',
  'Whole Spices',
  'Dry Fruits & Nuts',
  'Family or Festive Hamper',
  'Bulk / Wholesale',
] as const

interface ThemedSelectProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  options?: readonly string[]
  required?: boolean
  name?: string
  invalid?: boolean
}

export function ThemedSelect({
  value,
  onChange,
  placeholder,
  options = INTEREST_OPTIONS,
  required,
  name,
  invalid = false,
}: ThemedSelectProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const label = value || placeholder

  return (
    <div className={`theme-select${open ? ' open' : ''}${invalid ? ' field-invalid' : ''}`} ref={rootRef}>
      {name && <input type="hidden" name={name} value={value} required={required} readOnly aria-hidden />}
      <button
        type="button"
        className="theme-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value ? '' : 'placeholder'}>{label}</span>
        <svg className="theme-select-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <ul className="theme-select-menu" role="listbox" id={listId} aria-label={placeholder}>
          {options.map((opt) => (
            <li key={opt} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={value === opt}
                className={`theme-select-option${value === opt ? ' active' : ''}`}
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
