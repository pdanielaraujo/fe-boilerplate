import { AppProviders } from './providers/AppProviders'
import { AppRouter } from './router/AppRouter'

export function App() {
  // The router owns the index/example route; providers remain at the application boundary.
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}
