import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function DefaultLayout() {
    return (
        <div className="app-container">
            <header>
                <Navbar />
            </header>
            <main>
                <Outlet />
            </main>

            <footer>
                <Footer />
            </footer>

        </div>
    )
}

export default DefaultLayout
