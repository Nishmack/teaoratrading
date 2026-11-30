import { useTeaora } from '../../context/TeaoraContext'
import type { FilterCategory, ProductCategory } from '../../lib/constants'
import { Icon } from '../SvgSymbols'
import { Reveal } from '../Reveal'

const TABS: { filter: FilterCategory; label: string; icon?: string }[] = [
  { filter: 'all', label: 'All Products' },
  { filter: 'tea', label: 'Tea Dust', icon: 'i-tea' },
  { filter: 'spices', label: 'Whole Spices', icon: 'i-spice' },
  { filter: 'dryfruits', label: 'Dry Fruits', icon: 'i-nut' },
]

const CARDS: { filter: ProductCategory; title: string; desc: string; count: string; icon: string }[] = [
  {
    filter: 'tea',
    title: 'Premium Tea Dust & Powder',
    desc: 'Strong, brisk CTC and dust blends for a rich kadak chai and a bright morning cup.',
    count: '2 Products',
    icon: 'i-tea',
  },
  {
    filter: 'spices',
    title: 'Whole Spices',
    desc: 'Fresh green cardamom pods, aromatic cinnamon sticks and everyday kitchen staples.',
    count: '2 Products',
    icon: 'i-spice',
  },
  {
    filter: 'dryfruits',
    title: 'Dry Fruits & Nuts',
    desc: 'Almonds, cashews, walnuts, figs, dates and mixed nut blends for healthy snacking.',
    count: '2 Products',
    icon: 'i-nut',
  },
]

export function Categories() {
  const { filter, setFilter } = useTeaora()

  const pickCategory = (cat: FilterCategory) => {
    setFilter(cat)
    if (cat !== 'all') {
      document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="section categories" id="categories">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Pillars</span>
          <h2>Crafted for Every Table</h2>
          <p>Three families of everyday essentials, selected for aroma, strength and freshness.</p>
        </Reveal>

        <Reveal className="filter-tabs" role="tablist" aria-label="Filter products by category">
          {TABS.map((tab) => (
            <button
              key={tab.filter}
              type="button"
              className={`filter-tab${filter === tab.filter ? ' active' : ''}`}
              role="tab"
              aria-selected={filter === tab.filter}
              onClick={() => setFilter(tab.filter)}
            >
              <span className="filter-tab-icon" aria-hidden={tab.icon ? undefined : true}>
                {tab.icon ? <Icon id={tab.icon} /> : null}
              </span>
              <span className="filter-tab-label">{tab.label}</span>
            </button>
          ))}
        </Reveal>

        <Reveal className="cat-grid">
          {CARDS.map((card) => (
            <button
              key={card.filter}
              type="button"
              className={`cat-card${filter !== 'all' && filter === card.filter ? ' active' : ''}`}
              role="tab"
              onClick={() => pickCategory(card.filter)}
            >
              <div className="cat-icon">
                <Icon id={card.icon} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <span className="cat-count">{card.count}</span>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  )
}