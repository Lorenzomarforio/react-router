import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function FullPageLayout() {
    return (
        <div className="app-container">

            <main>
                <Outlet />
            </main>



        </div>
    )
}

export default FullPageLayout