import { render, screen } from '@testing-library/react'
import Hero from './Hero'

test('renders name and title', () => {
  render(<Hero />)
  expect(screen.getByText('Ezethu Fokazi')).toBeInTheDocument()
  expect(screen.getByText(/QA Engineer/)).toBeInTheDocument()
})

test('Download CV link points to PDF', () => {
  render(<Hero />)
  const link = screen.getByRole('link', { name: /download cv/i })
  expect(link).toHaveAttribute('href', '/EzethuFokazi_CV.pdf')
})

test('View Projects link scrolls to projects section', () => {
  render(<Hero />)
  const link = screen.getByRole('link', { name: /view projects/i })
  expect(link).toHaveAttribute('href', '#projects')
})
