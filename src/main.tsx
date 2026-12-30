import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function AppShell() {
  return (
    <main aria-label="Application shell">
      <h1>React Project Foundation</h1>
      <p>Application shell ready.</p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
)
