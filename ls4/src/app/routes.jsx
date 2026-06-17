import { createBrowserRouter } from "react-router-dom"
import { Layout } from "./layout"
import { Orders } from "../pages/orders"
import { Favorites } from "../pages/favorites"
import { Auth } from "../pages/auth"
import { Basket } from "../pages/basket"
import { Home } from "../pages/home"
import { Providers } from "./providers"
import { RequireAuth } from "../components/require-auth"

export const routes = createBrowserRouter([
    {
        element: 
        <Providers>
        <Layout />
        </Providers>,
         children:  [
            { path: "/", element: <Home /> },
            { path: "/basket", element: <RequireAuth><Basket /></RequireAuth> },
            { path: "/orders", element: <Orders /> },
            { path: "/favorites", element: <RequireAuth><Favorites /></RequireAuth> },
            { path: "/auth", element: <Auth /> },
            { path: "*", element: <h1>страница не найдена </h1>}
        ]
    }
])
