import { createBrowserRouter, RouterProvider } from "react-router"

import Layout from "./pages/Layout"
import Home from "./pages/Home"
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
                        
                            <About />
            
                    ),
                },
                {
                   path: "info/:id",
                    element: (
                        
                            <Info />
            
                    ),
                },
                
            ],
        },
    ])

    return <RouterProvider router={router} />
}

export default App