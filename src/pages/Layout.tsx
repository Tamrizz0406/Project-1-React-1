import { Outlet, Link } from "react-router"

const Layout = () => {
    return (
        <div>
            <nav className="flex gap-5 p-5 bg-gray-200">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/todos">Todos</Link>
                <Link to="/login">Login</Link>
                <Link to="/users">Users</Link>
            </nav>

            <Outlet />
        </div>
    )
}

export default Layout