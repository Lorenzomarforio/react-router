import { Routes, Route } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Prodotti from './pages/Prodotti'
import DettagliProdotto from './pages/DettagliProdotto'
import Errore from './pages/Error'
import DefaultLayout from './layout/DefaultLayout'
import './App.css'
import FullPageLayout from './layout/FullPageLayout'
import { PriceProvider } from './context/PriceContext'



function App() {
  return (
    <PriceProvider>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/prodotti" element={<Prodotti />} />
          <Route path="/prodotti/:id" element={<DettagliProdotto />} />


          <Route element={<FullPageLayout />}>
            <Route path="*" element={<Errore />} />
          </Route>

        </Route>
      </Routes>

    </PriceProvider>
  )
}
export default App