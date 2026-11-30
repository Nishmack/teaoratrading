import { type FormEvent, useState } from 'react'
import { openWhatsApp, useTeaora } from '../../context/TeaoraContext'
import { Icon } from '../SvgSymbols'
import { Reveal } from '../Reveal'
import { INTEREST_OPTIONS, ThemedSelect } from '../ThemedSelect'

type FieldKey = 'cafe' | 'name' | 'phone' | 'interest'
type FieldErrors = Partial<Record<FieldKey, string>>

const PHONE_MAX_DIGITS = 15
const PHONE_MIN_DIGITS = 7
const NAME_MIN = 2
const NAME_MAX = 80
const CAFE_MIN = 2
const CAFE_MAX = 120

function validateCafe(value: string): string {
  const v = value.trim()
  if (!v) return 'Please enter your cafe name.'
  if (v.length < CAFE_MIN) return `Cafe name must be at least ${CAFE_MIN} characters.`
  if (v.length > CAFE_MAX) return `Cafe name must be under ${CAFE_MAX} characters.`
  return ''
}

function validateName(value: string): string {
  const v = value.trim()
  if (!v) return 'Please enter your name.'
  if (v.length < NAME_MIN) return `Name must be at least ${NAME_MIN} characters.`
  if (v.length > NAME_MAX) return `Name must be under ${NAME_MAX} characters.`
  if (!/^[\p{L}\s.'-]+$/u.test(v)) return 'Name can only contain letters, spaces, and . \' -'
  return ''
}

function validatePhone(digits: string): string {
  if (!digits) return 'Please enter your WhatsApp number.'
  if (digits.length < PHONE_MIN_DIGITS) return `Enter at least ${PHONE_MIN_DIGITS} digits.`
  if (digits.length > PHONE_MAX_DIGITS) return `Number cannot exceed ${PHONE_MAX_DIGITS} digits.`
  return ''
}

function validateInterest(value: string): string {
  if (!value) return 'Please choose what you are interested in.'
  if (!INTEREST_OPTIONS.includes(value as (typeof INTEREST_OPTIONS)[number])) return 'Please select a valid option.'
  return ''
}

export function Order() {
  const { country, showToast } = useTeaora()
  const [cafe, setCafe] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})

  const setFieldError = (key: FieldKey, message: string) => {
    setErrors((prev) => {
      const next = { ...prev }
      if (message) next[key] = message
      else delete next[key]
      return next
    })
  }

  const validateField = (key: FieldKey): string => {
    switch (key) {
      case 'cafe':
        return validateCafe(cafe)
      case 'name':
        return validateName(name)
      case 'phone':
        return validatePhone(phone)
      case 'interest':
        return validateInterest(interest)
    }
  }

  const touchValidate = (key: FieldKey) => {
    const message = validateField(key)
    setFieldError(key, message)
  }

  const validateAll = (): boolean => {
    const next: FieldErrors = {
      cafe: validateCafe(cafe),
      name: validateName(name),
      phone: validatePhone(phone),
      interest: validateInterest(interest),
    }
    const cleaned = Object.fromEntries(Object.entries(next).filter(([, msg]) => msg)) as FieldErrors
    setErrors(cleaned)
    return Object.keys(cleaned).length === 0
  }

  const onPhoneChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, PHONE_MAX_DIGITS)
    setPhone(digits)
    if (errors.phone) setFieldError('phone', validatePhone(digits))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validateAll()) {
      showToast('Please fix the highlighted fields')
      return
    }
    const msg = `Hello Teaora Traders, I am ${name.trim()} from ${cafe.trim()} cafe. I am interested in: ${interest}. My WhatsApp: ${phone.trim()}.`
    openWhatsApp(country, msg)
    setCafe('')
    setName('')
    setPhone('')
    setInterest('')
    setErrors({})
    showToast('Opening WhatsApp with your inquiry')
  }

  return (
    <section className="section order" id="order">
      <div className="container order-cta">
        <Reveal>
          <span className="eyebrow">Get in Touch</span>
          <h2>Stock Your Kitchen with Teaora</h2>
          <p>
            This site showcases our range—orders are not placed here. Share what you need in Quick Inquiry and our team
            will reply on WhatsApp with availability, pricing and delivery.
          </p>
          <ul className="order-points">
            {['Freshness you can open and smell', 'Sealed packs in every size', 'Festive and family hampers on request'].map(
              (point) => (
                <li key={point}>
                  <Icon id="i-check" />
                  {point}
                </li>
              ),
            )}
          </ul>
        </Reveal>
        <Reveal>
          <form className="order-card" id="inquiryForm" noValidate onSubmit={onSubmit}>
            <h3>Quick Inquiry</h3>
            <p>Tell us what your cafe needs—tea, spices and pantry stock—and we will reply on WhatsApp.</p>
            <div className="form-row">
              <div className="form-field">
                <input
                  type="text"
                  name="cafe"
                  placeholder="Cafe name"
                  required
                  autoComplete="organization"
                  maxLength={CAFE_MAX}
                  aria-invalid={Boolean(errors.cafe)}
                  aria-describedby={errors.cafe ? 'cafe-error' : undefined}
                  className={errors.cafe ? 'field-invalid' : undefined}
                  value={cafe}
                  onChange={(e) => {
                    setCafe(e.target.value)
                    if (errors.cafe) setFieldError('cafe', validateCafe(e.target.value))
                  }}
                  onBlur={() => touchValidate('cafe')}
                />
                {errors.cafe && (
                  <span className="form-error" id="cafe-error" role="alert">
                    {errors.cafe}
                  </span>
                )}
              </div>
              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  maxLength={NAME_MAX}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={errors.name ? 'field-invalid' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setFieldError('name', validateName(e.target.value))
                  }}
                  onBlur={() => touchValidate('name')}
                />
                {errors.name && (
                  <span className="form-error" id="name-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>
              <div className="form-field">
                <input
                  type="tel"
                  name="phone"
                  placeholder="WhatsApp number"
                  required
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={PHONE_MAX_DIGITS}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={errors.phone ? 'field-invalid' : undefined}
                  value={phone}
                  onChange={(e) => onPhoneChange(e.target.value)}
                  onBlur={() => touchValidate('phone')}
                />
                {errors.phone && (
                  <span className="form-error" id="phone-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>
              <div className="form-field">
                <ThemedSelect
                  name="interest"
                  required
                  invalid={Boolean(errors.interest)}
                  placeholder="What are you interested in?"
                  value={interest}
                  onChange={(v) => {
                    setInterest(v)
                    if (errors.interest) setFieldError('interest', validateInterest(v))
                  }}
                />
                {errors.interest && (
                  <span className="form-error" id="interest-error" role="alert">
                    {errors.interest}
                  </span>
                )}
              </div>
            </div>
            <button type="submit" className="btn wa-btn btn-block">
              <Icon id="i-wa" style={{ width: 20, height: 20 }} />
              Send on WhatsApp
            </button>
            <p className="tiny-note">We never share your details. Messages go directly to our team.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}