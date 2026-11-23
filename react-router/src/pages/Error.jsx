import { useRouteError } from "react-router"
import Navbar from "../components/Navbar"
export default function Error() {
    return (
        <>
            <Navbar />
            <div className="app-container">
                <h2>Error</h2>
                <p>{useRouteError().message}</p>
            </div>
        </>
    )
}