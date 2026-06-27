import { render, screen } from '@testing-library/react'
import Sidebar from './Sidebar'

test('renders EF logo', () => {
  render(<Sidebar activeSection="hero" />)
  expect(screen.getByText('EF')).toBeInTheDocument()
})

test('renders all nav links', () => {
  render(<Sidebar activeSection="hero" />)
  expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /skills/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /certifications/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
})

test('active nav link has highlighted background', () => {
  render(<Sidebar activeSection="skills" />)
  const activeLink = screen.getByRole('link', { name: /skills/i })
  expect(activeLink).toHaveClass('bg-white/10')
})
