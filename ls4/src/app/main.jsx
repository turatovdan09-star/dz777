import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import './index.css'
import { routes } from './routes.jsx'
import { RouterProvider } from 'react-router-dom'

const root = createRoot(document.getElementById('root'))
root.render(
    <RouterProvider router ={routes} />
)
