import { render, screen } from '@testing-library/react'
import Projects from './Projects'

test('renders Projects heading', () => {
  render(<Projects />)
  expect(screen.getByText('Projects')).toBeInTheDocument()
})

test('renders all 8 project cards', () => {
  render(<Projects />)
  expect(screen.getAllByRole('link', { name: /github/i })).toHaveLength(8)
})

test('renders OpenCart project', () => {
  render(<Projects />)
  expect(screen.getByText('OpenCart E-Commerce Automation')).toBeInTheDocument()
})
