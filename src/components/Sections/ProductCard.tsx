import { useEffect, useState } from 'react'
import { useTeaora } from '../../context/TeaoraContext'
import type { Product } from '../../lib/constants'
import { Reveal } from '../Reveal'

export function ProductCard({ product }: { product: Product }) {
  const { filter } = useTeaora()
  const [packIndex, setPackIndex] = useState(0)
  const [fadeIn, setFadeIn] = useState(false)

  const hidden = filter !== 'all' && filter !== product.category

  useEffect(() => {
    if (!hidden) {
      setFadeIn(false)
      void document.body.offsetHeight
      setFadeIn(true)
    }
  }, [filter, hidden])

  return (
    <Reveal
      as="article"
      className={`product${hidden ? ' hide' : ''}${!hidden && fadeIn ? ' fade-in' : ''}`}
    >
      <div className="product-art">
        <span className={`product-badge${product.badgeGreen ? ' green' : ''}`}>{product.badge}</span>
        <img src={product.image} alt={product.name} className="product-photo" loading="lazy" decoding="async" />
      </div>
      <div className="product-body">
        <span className="product-cat">{product.catLabel}</span>
        <h3>{product.name}</h3>
        <p className="product-note">{product.note}</p>
        <div className="pack-sizes">
          <span>Pack sizes</span>
          <div className="size-options" role="group" aria-label="Pack size">
            {product.packs.map((p, i) => (
              <button
                key={p.size}
                type="button"
                className={`size-btn${i === packIndex ? ' active' : ''}`}
                aria-pressed={i === packIndex}
                onClick={() => setPackIndex(i)}
              >
                {p.size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}