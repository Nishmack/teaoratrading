import { Icon } from '../SvgSymbols'
import { Reveal } from '../Reveal'

const CARDS = [
  { num: 'i.', icon: 'i-leaf', title: 'Carefully Sourced', text: 'Each tea, spice and nut is selected for aroma, colour and grade before it ever reaches our packing line.' },
  { num: 'ii.', icon: 'i-shield', title: 'Hygienically Sealed', text: 'Clean handling and airtight packaging lock in freshness, so the aroma you open is the aroma you bought.' },
  { num: 'iii.', icon: 'i-aroma', title: 'No Compromises', text: 'No artificial colours, no filler and no shortcuts. Just the natural character of each ingredient.' },
  { num: 'iv.', icon: 'i-family', title: 'Everyday Family Value', text: 'Premium quality at fair prices, designed for the kitchen you use every single morning and evening.' },
]

export function Quality() {
  return (
    <section className="section quality" id="why">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Promise</span>
          <h2>Pure Tea. Pure Trust.</h2>
          <p>
            Every pack carries the same care we would want in our own kitchen: honest sourcing, sealed freshness and value
            your family can count on.
          </p>
        </Reveal>
        <div className="quality-grid">
          {CARDS.map((card) => (
            <Reveal key={card.title} className="q-card">
              <div className="q-num">{card.num}</div>
              <Icon id={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}