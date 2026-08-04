import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import Home from './pages/Home.tsx'
import ContactUs from './pages/ContactUs.tsx'
import Games from './pages/Games.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "contact",
        element: <ContactUs />
      },
      {
        path: "games",
        element: <Games />
      }
    ]
  }
])

export default router
