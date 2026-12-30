import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { App } from '../App'
import { useAppStore } from '../../stores/useAppStore'

describe('application infrastructure', () => {
  it('renders the example route through the application providers', () => {
    render(<App />)

    expect(screen.getByRole('main', { name: 'Application shell' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'React Project Foundation' })).toBeInTheDocument()
  })

  it('exposes sidebar state actions independently from server state', () => {
    useAppStore.getState().setSidebarOpen(false)

    useAppStore.getState().toggleSidebar()
    expect(useAppStore.getState().isSidebarOpen).toBe(true)

    useAppStore.getState().setSidebarOpen(false)
    expect(useAppStore.getState().isSidebarOpen).toBe(false)
  })
})
