import { Icon } from '../SvgSymbols'
import { Reveal } from '../Reveal'

export function Hampers() {
  return (
    <section className="section hampers" id="family">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Family &amp; Festive</span>
          <h2>Curated Hampers for Home &amp; Gifting</h2>
          <p>
            Thoughtfully bundled combinations of tea, spices and dry fruits, ready to brighten a family kitchen or a
            festive table.
          </p>
        </Reveal>
        <div className="hamper-grid">
          <Reveal className="hamper">
            <div className="hamper-top">
              <h3>Everyday Chai Box</h3>
              <p>For the family that starts every morning together.</p>
            </div>
            <ul className="hamper-items">
              <li>
                <Icon id="i-check" />
                <span>
                  <b>500g</b> Royal Tea Dust
                </span>
              </li>
              <li>
                <Icon id="i-check" />
                <span>
                  <b>50g</b> Green Cardamom
                </span>
              </li>
              <li>
                <Icon id="i-check" />
                <span>
                  <b>100g</b> Cinnamon Sticks
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="hamper featured">
            <div className="hamper-ribbon">Most Gifted</div>
            <div className="hamper-top">
              <h3>Festive Family Hamper</h3>
              <p>A generous spread of tea, spices and nuts for celebrations.</p>
            </div>
            <ul className="hamper-items">
              <li>
                <Icon id="i-check" />
                <span>
                  <b>1kg</b> Estate Assam Tea Powder
                </span>
              </li>
              <li>
                <Icon id="i-check" />
                <span>
                  <b>100g</b> Green Cardamom + <b>100g</b> Cinnamon
                </span>
              </li>
              <li>
                <Icon id="i-check" />
                <span>
                  <b>500g</b> Royal Mixed Dry Fruits &amp; Nuts
                </span>
              </li>
              <li>
                <Icon id="i-check" />
                <span>
                  <b>250g</b> Sun-Dried Figs &amp; Dates
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}