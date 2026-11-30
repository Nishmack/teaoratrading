const FOOTER_LINKS = [
  { href: '#categories', label: 'Categories' },
  { href: '#why', label: 'Why Teaora' },
  { href: '#best-sellers', label: 'Best Sellers' },
  { href: '#family', label: 'Family Packs' },
] as const

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer site-footer--premium">
      <div className="container footer-bar">
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="footer-meta">
          <span>&copy; {year} Teaora Traders · Pure Tea. Pure Trust.</span>
        </div>
      </div>
    </footer>
  )
}