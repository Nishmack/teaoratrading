import { assetUrl } from '../lib/assetUrl'

const LOGO_SRC = assetUrl('/teaora-logo.png')

type LogoVariant = 'header' | 'footer' | 'tile'

export function Logo({ variant = 'header', className = '' }: { variant?: LogoVariant; className?: string }) {
  return (
    <img
      src={LOGO_SRC}
      alt="Teaora — Pure Tea. Pure Trust."
      className={`teaora-logo teaora-logo--${variant} ${className}`.trim()}
      decoding="async"
    />
  )
}