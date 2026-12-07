import { createBrowserRouter, RouterProvider } from "react-router"

import Layout from "./pages/Layout"
import Home from "./pages/Home"
import Auth from "./pages/Auth"
import About from "./pages/About"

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
            
                
        
            ],
        },
    ])

    return <RouterProvider router={router} />
}

export default App