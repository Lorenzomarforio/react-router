import { NavLink } from 'react-router-dom'
function Navbar() {
    return (
        <header className="navbar">
            <ul className="nav-links">
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/prodotti">Prodotti</NavLink></li>
            </ul>
        </header>
    )
}
export default Navbar