import { useState } from 'react'
import { openWhatsApp, useTeaora } from '../context/TeaoraContext'
import { thumbSVG } from '../lib/thumbSvg'
import { Icon } from './SvgSymbols'

export function CartDrawer() {
  const {
    bag,
    bagTotals,
    drawerOpen,
    closeDrawer,
    format,
    country,
    updateQty,
    removeFromBag,
    clearBag,
    showToast,
    checkoutSuccess,
    setCheckoutSuccess,
    checkoutFieldsVisible,
    setCheckoutFieldsVisible,
  } = useTeaora()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [hideCheckoutBtn, setHideCheckoutBtn] = useState(false)

  const { items, total } = bagTotals()
  const hasItems = items > 0

  const handleCheckout = () => {
    if (items === 0) return

    if (hasItems && checkoutFieldsVisible && !checkoutSuccess) {
      if (!name.trim() || !phone.trim()) {
        showToast('Please add your name and WhatsApp number to continue')
        return
      }
      const lines: string[] = []
      lines.push('Hello Teaora Traders, I would like to place this order:')
      lines.push('')
      bag.forEach((i) => lines.push(`• ${i.name} (${i.size}) x${i.qty} = ${format(i.qty * i.price)}`))
      lines.push('')
      lines.push(`Total: ${format(total)} (${items} item${items > 1 ? 's' : ''})`)
      lines.push('')
      lines.push(`Name: ${name.trim()}`)
      lines.push(`WhatsApp: ${phone.trim()}`)
      if (address.trim()) lines.push(`Delivery: ${address.trim()}`)

      openWhatsApp(country, lines.join('\n'))
      setHideCheckoutBtn(true)
      setCheckoutSuccess(true)
      return
    }
    setCheckoutFieldsVisible(true)
  }

  const resetBag = () => {
    clearBag()
    setName('')
    setPhone('')
    setAddress('')
    setCheckoutSuccess(false)
    setCheckoutFieldsVisible(false)
    setHideCheckoutBtn(false)
  }

  return (
    <>
      <div className={`overlay${drawerOpen ? ' show' : ''}`} id="overlay" onClick={closeDrawer} role="presentation" />
      <aside
        className={`drawer${drawerOpen ? ' open' : ''}`}
        id="drawer"
        aria-label="Order bag"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <h3>Your Order Bag</h3>
          <button type="button" className="close-btn" id="cartClose" aria-label="Close order bag" onClick={closeDrawer}>
            <Icon id="i-close" />
          </button>
        </div>
        <div className="drawer-body" id="cartBody">
          {!hasItems ? (
            <div className="empty">
              <Icon id="i-cart" />
              <h4 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', marginBottom: 8, color: 'var(--green-deep)' }}>
                Your bag is empty
              </h4>
              <p>Add a tea, spice, dry fruit or coffee pack to begin your order.</p>
            </div>
          ) : (
            Array.from(bag.entries()).map(([key, item]) => (
              <div className="cart-item" key={key}>
                <div className="cart-thumb">
                  <svg viewBox="0 0 60 60" dangerouslySetInnerHTML={{ __html: thumbSVG[item.thumb] || thumbSVG.tea }} />
                </div>
                <div className="cart-info">
                  <strong>{item.name}</strong>
                  <small>
                    {item.size} · {format(item.price)} each
                  </small>
                  <div className="qty">
                    <button type="button" aria-label="Decrease quantity" onClick={() => updateQty(key, -1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => updateQty(key, 1)}>
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <div className="cart-line-price">{format(item.qty * item.price)}</div>
                  <button type="button" className="remove" onClick={() => removeFromBag(key)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot" id="cartFoot">
          <div className="totals">
            <span>Items</span>
            <span id="totalItems">{items}</span>
          </div>
          <div className="totals grand">
            <span>Total</span>
            <span id="totalPrice">{format(total)}</span>
          </div>
          <p className="shipping-note">Delivery charges are confirmed on WhatsApp. Taxes included.</p>
          <div className={`checkout-form${hasItems && checkoutFieldsVisible ? ' show' : ''}`} id="checkoutForm">
            <input
              type="text"
              id="cName"
              placeholder="Your name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              id="cPhone"
              placeholder="WhatsApp number"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              type="text"
              id="cAddress"
              placeholder="Delivery address (city, PIN)"
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          {!hideCheckoutBtn && (
            <button
              type="button"
              className="btn btn-primary btn-block"
              id="checkoutBtn"
              disabled={items === 0}
              style={{ opacity: items === 0 ? 0.5 : 1 }}
              onClick={handleCheckout}
            >
              Proceed to Order
            </button>
          )}
          <div className={`success${checkoutSuccess ? ' show' : ''}`} id="successBox">
            <div className="tick">
              <Icon id="i-check" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Order Ready!</h3>
            <p style={{ color: 'var(--muted)', fontSize: '.92rem', marginBottom: 16 }}>
              Your order summary has been opened in WhatsApp for confirmation.
            </p>
            <button type="button" className="btn btn-outline btn-sm" id="resetBag" onClick={resetBag}>
              Start a New Order
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}