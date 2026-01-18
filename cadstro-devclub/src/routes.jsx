import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import ListUsers from "./pages/ListUsers";


const router = createBrowserRouter([
    {
        path: '/cadastro',
        element: <Home />
    },
    {
        path: '/usuarios',
        element: <ListUsers />
    }
])

export default router