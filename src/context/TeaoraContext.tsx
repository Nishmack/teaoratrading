import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { WA_NUMBER, formatPrice, type BagItem, type Country, type FilterCategory } from '../lib/constants'

interface TeaoraContextValue {
  country: Country
  setCountry: (c: Country) => void
  format: (n: number) => string
  filter: FilterCategory
  setFilter: (f: FilterCategory) => void
  bag: Map<string, BagItem>
  addToBag: (item: Omit<BagItem, 'qty'>) => void
  updateQty: (key: string, delta: number) => void
  removeFromBag: (key: string) => void
  clearBag: () => void
  bagTotals: () => { items: number; total: number }
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  toast: string | null
  showToast: (msg: string) => void
  navScrolled: boolean
  mobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  activeNav: string
  setActiveNav: (href: string) => void
  checkoutSuccess: boolean
  setCheckoutSuccess: (v: boolean) => void
  checkoutFieldsVisible: boolean
  setCheckoutFieldsVisible: (v: boolean) => void
}

const TeaoraContext = createContext<TeaoraContextValue | null>(null)

export function TeaoraProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<Country>('IN')
  const [filter, setFilter] = useState<FilterCategory>('all')
  const [bag, setBag] = useState<Map<string, BagItem>>(new Map())
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('')
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)
  const [checkoutFieldsVisible, setCheckoutFieldsVisible] = useState(false)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const format = useCallback((n: number) => formatPrice(n, country), [country])

  const setCountry = useCallback((c: Country) => {
    setCountryState(c)
    document.body.dataset.country = c
  }, [])

  useEffect(() => {
    document.body.dataset.country = country
    const onScroll = () => setNavScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [country])

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [drawerOpen])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  const bagTotals = useCallback(() => {
    let items = 0
    let total = 0
    bag.forEach((i) => {
      items += i.qty
      total += i.qty * i.price
    })
    return { items, total }
  }, [bag])

  const addToBag = useCallback((item: Omit<BagItem, 'qty'>) => {
    const key = `${item.id}|${item.size}`
    setBag((prev) => {
      const next = new Map(prev)
      const existing = next.get(key)
      if (existing) next.set(key, { ...existing, qty: existing.qty + 1 })
      else next.set(key, { ...item, qty: 1 })
      return next
    })
  }, [])

  const updateQty = useCallback((key: string, delta: number) => {
    setBag((prev) => {
      const next = new Map(prev)
      const item = next.get(key)
      if (!item) return prev
      const qty = item.qty + delta
      if (qty <= 0) next.delete(key)
      else next.set(key, { ...item, qty })
      return next
    })
  }, [])

  const removeFromBag = useCallback((key: string) => {
    setBag((prev) => {
      const next = new Map(prev)
      next.delete(key)
      return next
    })
  }, [])

  const clearBag = useCallback(() => setBag(new Map()), [])

  const openDrawer = useCallback(() => {
    setCheckoutSuccess(false)
    setCheckoutFieldsVisible(false)
    setDrawerOpen(true)
  }, [])

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const value = useMemo(
    () => ({
      country,
      setCountry,
      format,
      filter,
      setFilter,
      bag,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      bagTotals,
      drawerOpen,
      openDrawer,
      closeDrawer,
      toast,
      showToast,
      navScrolled,
      mobileNavOpen,
      setMobileNavOpen,
      activeNav,
      setActiveNav,
      checkoutSuccess,
      setCheckoutSuccess,
      checkoutFieldsVisible,
      setCheckoutFieldsVisible,
    }),
    [
      country,
      setCountry,
      format,
      filter,
      bag,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      bagTotals,
      drawerOpen,
      openDrawer,
      closeDrawer,
      toast,
      showToast,
      navScrolled,
      mobileNavOpen,
      checkoutSuccess,
      checkoutFieldsVisible,
    ],
  )

  return <TeaoraContext.Provider value={value}>{children}</TeaoraContext.Provider>
}

export function useTeaora() {
  const ctx = useContext(TeaoraContext)
  if (!ctx) throw new Error('useTeaora must be used within TeaoraProvider')
  return ctx
}

export function openWhatsApp(country: Country, text: string) {
  window.open(`https://wa.me/${WA_NUMBER[country]}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}