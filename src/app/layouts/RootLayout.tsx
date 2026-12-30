import { Outlet } from 'react-router-dom'

export function RootLayout() {
  return (
    <div>
      <header>
        <p>React Project Foundation</p>
      </header>
      <main aria-label="Application shell">
        <Outlet />
      </main>
    </div>
  )
}
