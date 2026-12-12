import { Outlet, Link } from "react-router"

const Layout = () => {
    return (
        <div>
            <nav className="flex gap-5 p-5 bg-gray-200">
                <Link to="/">Zustand</Link>
                <Link to="/redux">Redux</Link>
                <Link to="/jotai">Jotai</Link>
                <Link to="/zustand-async">Zustand Async</Link>
            </nav>
            <Outlet />
        </div>
    )
}

export default Layout