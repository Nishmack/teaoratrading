import { PRODUCTS } from '../../data/products'
import { Reveal } from '../Reveal'
import { ProductCard } from './ProductCard'

export function Products() {
  return (
    <section className="section products" id="best-sellers">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Best Sellers</span>
          <h2>Pick Your Pack</h2>
          <p>
            Explore our tea dust, spices and dry fruits. Tap a pack size to see what we offer—this landing page is for
            browsing only. When you are ready to buy, use Quick Inquiry below and we will connect with you on WhatsApp.
          </p>
        </Reveal>
        <div className="product-grid" id="productGrid">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}