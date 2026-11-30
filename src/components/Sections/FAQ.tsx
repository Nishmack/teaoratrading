import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../SvgSymbols'
import { Reveal } from '../Reveal'

interface FaqItem {
  q: string
  a: ReactNode
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'What is the shelf life of your tea dust and spices?',
    a: 'Tea dust and whole spices stay at their best for about 6 to 12 months when kept in the sealed pack, away from moisture, heat and direct sunlight. Dry fruits and nuts are best within about 6 months. The best-before date is printed on every pack.',
  },
  {
    q: 'How is the packaging kept fresh?',
    a: 'Each product is packed in clean, food-grade, airtight pouches or jars. Once opened, we recommend resealing the pack tightly or transferring to a dry, airtight container.',
  },
  {
    q: 'Do you accept bulk and family orders?',
    a: 'Yes. For bulk, wedding, office or festive orders, message us on WhatsApp with your quantities and we will share a tailored quote and pack options.',
  },
  {
    q: 'How long does delivery take?',
    a: (
      <>
        <span className="m-ae">We deliver across Dubai and all UAE emirates.</span>
        <span className="m-in">We deliver across India.</span> Orders are usually dispatched within 1 to 2 working days,
        and we confirm the exact delivery estimate when your order is confirmed.
      </>
    ),
  },
]

function FaqAccordionItem({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [maxHeight, setMaxHeight] = useState<string | null>(open ? 'auto' : null)

  useEffect(() => {
    if (open && innerRef.current) {
      setMaxHeight(`${innerRef.current.scrollHeight}px`)
    } else {
      setMaxHeight(null)
    }
  }, [open, item])

  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={onToggle}>
        {item.q}
        <span className="faq-icon">
          <Icon id="i-plus" />
        </span>
      </button>
      <div className="faq-a" style={{ maxHeight: maxHeight ?? undefined }}>
        <div className="faq-a-inner" ref={innerRef}>
          {item.a}
        </div>
      </div>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq-wrap">
        <Reveal className="faq-intro">
          <span className="eyebrow">Questions</span>
          <h2>Good to Know Before You Order</h2>
          <p>
            Everything you need about freshness, packing, bulk orders and delivery. Still curious? Message us on WhatsApp.
          </p>
          <a href="#order" className="btn btn-primary">
            Ask Us on WhatsApp
          </a>
        </Reveal>
        <Reveal className="faq-list">
          {FAQ_ITEMS.map((item, i) => (
            <FaqAccordionItem
              key={item.q}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}