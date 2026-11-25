import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar' // 1. Importi la Navbar
import About from './pages/About'
import Home from './pages/Home'
import Prodotti from './pages/Prodotti'
import DettagliProdotto from './pages/DettagliProdotto'
import Errore from './pages/Error'
import './App.css'
import Footer from './pages/Footer'
function App() {
  return (
    <div className="app-container">
      <header>
        <Navbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/prodotti" element={<Prodotti />} />
          <Route path="/prodotti/:id" element={<DettagliProdotto />} />
          <Route path="*" element={<Errore />} />
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default App