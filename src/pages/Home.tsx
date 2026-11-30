import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Categories } from '../components/Sections/Categories'
import { FAQ } from '../components/Sections/FAQ'
import { Hampers } from '../components/Sections/Hampers'
import { Order } from '../components/Sections/Order'
import { Products } from '../components/Sections/Products'
import { Quality } from '../components/Sections/Quality'
import { Testimonials } from '../components/Sections/Testimonials'
import { SvgSymbols } from '../components/SvgSymbols'
import { Toast } from '../components/Toast'
import { useNavSpy } from '../hooks/useNavSpy'

export function Home() {
  useNavSpy()

  return (
    <>
      <SvgSymbols />
      <Header />
      <main id="top">
        <Hero />
        <Categories />
        <Products />
        <Quality />
        <Hampers />
        <Testimonials />
        <FAQ />
        <Order />
      </main>
      <Footer />
      <Toast />
    </>
  )
}