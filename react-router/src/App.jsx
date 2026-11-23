import { Routes, Route, BrowserRouter } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Prodotti from './pages/Prodotti'
import './App.css'
import { NavLink } from 'react-router'

function App() {
  return (
    <div className="app-container">
      <header className='navbar'>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/prodotti">Prodotti</NavLink></li>


      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prodotti" element={<Prodotti />} />
        <Route path="" element={<Error />} />
      </Routes>
    </div>

  )
}

export default App
