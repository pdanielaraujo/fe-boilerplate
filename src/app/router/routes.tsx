import { createBrowserRouter } from 'react-router-dom'

import { RootLayout } from '../layouts/RootLayout'
import { ExamplePlaceholder, NotFound } from './pages'

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <ExamplePlaceholder /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

export const appRouter = createBrowserRouter(routes)
