import { TeaoraProvider } from './context/TeaoraContext'
import { Home } from './pages/Home'

export default function App() {
  return (
    <TeaoraProvider>
      <Home />
    </TeaoraProvider>
  )
}