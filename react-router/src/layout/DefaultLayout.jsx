import { Outlet } from 'react-router'
function DefaultLayout() {
    return (

        <div className="DEBUG">
            <Outlet />
        </div>

    )
}

export default DefaultLayout