import { Icon } from './SvgSymbols'
import { Logo } from './Logo'
import { Reveal } from './Reveal'

const HERO_MARQUEE = [
  'Freshness',
  'Quality',
  'Taste You Can Trust',
  'Premium Tea Dust',
  'Whole Spices',
  'Dry Fruits',
] as const

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow m-in">Premium Indian Pantry</span>
          <span className="eyebrow m-ae">Premium Indian Pantry · Dubai</span>
          <h1>
            Why Compromise on the Quality of What Your <em>Family</em> Enjoys Every Day?
          </h1>
          <p className="hero-sub">
            Premium <strong>tea dust</strong>, <strong>whole spices</strong> and <strong>dry fruits</strong>, freshly sourced,
            hygienically sealed and crafted for everyday family wellness and a rich, lingering aroma.
          </p>
          <div className="hero-ctas">
            <a href="#best-sellers" className="btn btn-primary">
              Shop Tea Dust, Spices &amp; Dry Fruits
            </a>
            <a href="#family" className="btn btn-outline">
              Explore Family Combos
            </a>
          </div>
          <div className="trust-strip">
            {['Carefully Selected Products', 'Fresh Aroma & Rich Taste', 'Quality You Can Trust'].map((label) => (
              <div className="trust-item" key={label}>
                <i>
                  <Icon id="i-check" />
                </i>
                {label}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="div" className="collage" aria-label="Teaora product showcase">
          <div className="collage-frame" />

          <div className="tile tile-tea">
            <svg className="art" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 150 Q50 120 100 150 T200 140 V200 H0Z" fill="rgba(93,130,35,.35)" />
              <path d="M0 170 Q60 150 120 172 T200 165 V200 H0Z" fill="rgba(93,130,35,.22)" />
            </svg>
            <Logo variant="tile" />
            <div className="label">Tea Dust</div>
            <div className="sub">Strong &amp; Brisk</div>
          </div>

          <div className="tile tile-spice">
            <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
              <g fill="none" stroke="rgba(198,151,73,.5)" strokeWidth="5" strokeLinecap="round">
                <line x1="40" y1="20" x2="70" y2="150" />
                <line x1="70" y1="20" x2="100" y2="150" />
                <line x1="100" y1="20" x2="130" y2="150" />
              </g>
              <ellipse cx="150" cy="110" rx="18" ry="10" fill="#5D8223" opacity=".7" />
              <ellipse cx="110" cy="60" rx="14" ry="8" fill="#5D8223" opacity=".6" />
            </svg>
            <div className="label">Green Cardamom &amp; Cinnamon</div>
          </div>

          <div className="tile tile-dry">
            <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="60" cy="60" r="22" fill="rgba(198,151,73,.55)" />
              <circle cx="120" cy="50" r="18" fill="rgba(160,110,60,.6)" />
              <circle cx="90" cy="110" r="20" fill="rgba(198,151,73,.4)" />
              <ellipse cx="140" cy="120" rx="14" ry="22" fill="rgba(120,70,40,.55)" />
            </svg>
            <div className="label">Mixed Dry Fruits &amp; Figs</div>
          </div>

          <div className="hero-badge">
            <div className="dot">
              <Icon id="i-shield" style={{ color: '#C69749' }} />
            </div>
            <div>
              <strong>Sealed for Freshness</strong>
              <small>Hygienically packed, every pack</small>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hero-band" aria-hidden="true">
        <div className="hero-band__glow" />
        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 2 }).flatMap((_, dup) =>
              HERO_MARQUEE.map((label) => (
                <span className="marquee-item" key={`${dup}-${label}`}>
                  {label}
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}