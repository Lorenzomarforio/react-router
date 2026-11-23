import { Routes, Route, BrowserRouter } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Prodotti from './pages/Prodotti'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="navbar">
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/prodotti">Prodotti</a></li>
        </ul>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prodotti" element={<Prodotti />} />
      </Routes>
    </div>

  )
}

export default App
