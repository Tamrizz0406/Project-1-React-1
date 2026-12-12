import { createBrowserRouter, RouterProvider } from "react-router"

import Zustand from "./pages/Zustand"
import Jotai from "./pages/Jotai"
import Redux from "./pages/Redux"
import Layout from "./pages/Layout"




const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Zustand />,
                },
                {
                    path: "redux",
                    element: (
                        
                            <Redux />
            
                    ),
                },
                {
                    path: "jotai",
                    element: (
                        
                            <Jotai />
            
                    ),
                },
                
                
            ],
        },
    ])

    return <RouterProvider router={router} />
}

export default App