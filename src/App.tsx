import { createBrowserRouter, RouterProvider } from "react-router"

import Layout from "./pages/Layout"
import Home from "./pages/Home"
import Auth from "./pages/Auth"
import About from "./pages/About"
import Login from "./pages/Login"
import Todos from "./pages/Todos"
import TodoById from "./pages/TodoById"
import Users from "./pages/Users"
import Info from "./pages/Info"

const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Home />,
                },
                {
                    path: "about",
                    element: (
                        <Auth>
                            <About />
                        </Auth>
                    ),
                },
                {
    path: "products/:id",
    element: (
        <Auth>
            <Info />
        </Auth>
    )
},
                {
                    path: "users",
                    element: (
                        <Auth>
                            <Users />
                        </Auth>
                    ),
                },
                {
                    path: "login",
                    element: <Login />,
                },
                {
                    path: "todos",
                    element: (
                        <Auth>
                            <Todos />
                        </Auth>
                    ),
                },
                {
                    path: "todos/:id",
                    element: (
                        <Auth>
                            <TodoById />
                        </Auth>
                    ),
                },
            ],
        },
    ])

    return <RouterProvider router={router} />
}

export default App