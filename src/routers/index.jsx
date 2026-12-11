import { createBrowserRouter } from 'react-router'

import ProtectedLayout from '../layouts/ProtectedLayout'
import PublicLayout from '../layouts/PublicLayout'

const router = createBrowserRouter([
  {
    path: '/',
    Component: PublicLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import('../pages/login/Login')

          return {
            Component: module.default,
          }
        },
      },
      {
        path: '/register',
        lazy: async () => {
          const module = await import('../pages/register/Register')

          return {
            Component: module.default,
          }
        },
      },
      {
        path: '/about',
        lazy: async () => {
          const module = await import('../pages/about/About')

          return {
            Component: module.default,
          }
        },
      },
    ],
  },
  {
    path: '/',
    Component: ProtectedLayout,
    children: [
      {
        path: '/home',
        lazy: async () => {
          const module = await import('../pages/home/Home')

          return {
            Component: module.default,
          }
        },
      },
    ],
  },
])

export default router
