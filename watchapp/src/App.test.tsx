// @vitest-environment jsdom

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
})

describe('Chronova experience', () => {
  it('renders the premium luxury marketplace brand', () => {
    render(<App />)

    expect(screen.getAllByText(/Chronova/i).length).toBeGreaterThan(0)
  })
})
