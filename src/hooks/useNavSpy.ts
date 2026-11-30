import { useEffect } from 'react'
import { useTeaora } from '../context/TeaoraContext'

const SECTION_IDS = ['categories', 'why', 'best-sellers', 'family', 'faq']

export function useNavSpy() {
  const { setActiveNav } = useTeaora()

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [setActiveNav])
}