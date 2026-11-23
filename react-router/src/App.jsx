import { Routes, Route, NavLink } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Prodotti from './pages/Prodotti'
import DettagliProdotto from './pages/DettagliProdotto'
import Errore from './pages/Error'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className='navbar'>
        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/prodotti">Prodotti</NavLink></li>
        </ul>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prodotti" element={<Prodotti />} />
        <Route path="/prodotti/:id" element={<DettagliProdotto />} />
        <Route path="*" element={<Errore />} />
      </Routes>
    </div>
  )
}

export default App
