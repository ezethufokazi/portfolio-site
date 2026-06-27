import { render, screen } from '@testing-library/react'
import Skills from './Skills'

test('renders Skills heading', () => {
  render(<Skills />)
  expect(screen.getByText('Skills')).toBeInTheDocument()
})

test('renders all skill group labels', () => {
  render(<Skills />)
  expect(screen.getByText('Testing')).toBeInTheDocument()
  expect(screen.getByText('Languages')).toBeInTheDocument()
  expect(screen.getByText('Tools')).toBeInTheDocument()
  expect(screen.getByText('Dev Knowledge')).toBeInTheDocument()
})

test('renders Java skill tag', () => {
  render(<Skills />)
  expect(screen.getByText('Java')).toBeInTheDocument()
})
