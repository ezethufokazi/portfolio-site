import { render, screen, fireEvent } from '@testing-library/react'
import MobileNav from './MobileNav'

test('renders hamburger button', () => {
  render(<MobileNav activeSection="hero" />)
  expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
})

test('nav is hidden by default', () => {
  render(<MobileNav activeSection="hero" />)
  expect(screen.queryByRole('link', { name: /about/i })).not.toBeInTheDocument()
})

test('clicking hamburger shows nav links', () => {
  render(<MobileNav activeSection="hero" />)
  fireEvent.click(screen.getByRole('button', { name: /open menu/i }))
  expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
})
