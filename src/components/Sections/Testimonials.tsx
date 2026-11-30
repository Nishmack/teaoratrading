import { Reveal } from '../Reveal'

const TESTIMONIALS = [
  {
    region: 'm-in' as const,
    text: 'Our morning chai service runs on Teaora tea dust. The colour is strong, the cup tastes the same every time, and deliveries arrive on schedule.',
    initial: 'S',
    color: '#143322',
    name: 'Chef Suresh Nair',
    role: 'Head Chef, Spice Route, Kochi',
  },
  {
    region: 'm-in' as const,
    text: 'We use Alleppey cardamom and cinnamon in our biryani and desserts. The aroma holds up batch after batch, which keeps our recipes consistent.',
    initial: 'R',
    color: '#5D8223',
    name: 'Rahul Mathew',
    role: 'Owner, Harbour Kitchen, Bengaluru',
  },
  {
    region: 'm-in' as const,
    text: 'Our dessert counter depends on Teaora nuts and dry fruits. Quality is steady across orders, and the sealed packs make our prep and storage easier.',
    initial: 'A',
    color: '#B5893E',
    name: 'Anitha Krishnan',
    role: 'Executive Chef, The Green Leaf, Chennai',
  },
  {
    region: 'm-ae' as const,
    text: "Teaora's tea dust and cardamom are now a standard in our Dubai kitchen. Quality is consistent, the packaging keeps everything fresh in our heat, and WhatsApp ordering is quick.",
    initial: 'K',
    color: '#143322',
    name: 'Khalid Al Mansoori',
    role: 'Owner, Al Noor Cafe, Dubai',
  },
]

export function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Restaurant Partners</span>
          <h2 id="testimonials-heading">Trusted in Restaurant Kitchens</h2>
          <p className="m-in">Feedback from chefs and owners who stock Teaora for their daily service.</p>
          <p className="m-ae">Feedback from chefs and owners across Dubai and the UAE who stock Teaora for their daily service.</p>
        </Reveal>
        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <Reveal key={t.name} className={`testi ${t.region}`}>
              <div className="stars">★★★★★</div>
              <p>{t.text}</p>
              <div className="testi-who">
                <div className="avatar" style={{ background: t.color }}>
                  {t.initial}
                </div>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}