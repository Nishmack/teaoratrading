import { useTeaora } from '../context/TeaoraContext'
import { Logo } from './Logo'
import type { Country } from '../lib/constants'

const LINKS = [
  { href: '#categories', label: 'Categories' },
  { href: '#why', label: 'Why Teaora' },
  { href: '#best-sellers', label: 'Best Sellers' },
  { href: '#family', label: 'Family Packs' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const {
    navScrolled,
    mobileNavOpen,
    setMobileNavOpen,
    activeNav,
    country,
    setCountry,
  } = useTeaora()

  const closeMobile = () => {
    setMobileNavOpen(false)
  }

  return (
    <header className={`nav${navScrolled ? ' scrolled' : ''}`} id="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand brand--image" aria-label="Teaora Traders home">
          <Logo variant="header" />
        </a>
        <ul className={`nav-links${mobileNavOpen ? ' open' : ''}`} id="navLinks">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={activeNav === link.href ? 'active' : undefined}
                onClick={closeMobile}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <div className="country-switch" role="group" aria-label="Choose country">
            {(['IN', 'AE'] as Country[]).map((c) => (
              <button
                key={c}
                type="button"
                className={`country-btn${country === c ? ' active' : ''}`}
                data-country={c}
                aria-pressed={country === c}
                onClick={() => setCountry(c)}
              >
                {c === 'IN' ? 'India' : 'UAE'}
              </button>
            ))}
          </div>
          <a href="#best-sellers" className="btn btn-primary btn-sm" onClick={closeMobile}>
            Pick Your Pack
          </a>
          <button
            type="button"
            className={`menu-toggle${mobileNavOpen ? ' open' : ''}`}
            id="menuToggle"
            aria-label="Toggle menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}