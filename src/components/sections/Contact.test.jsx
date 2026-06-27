import { render, screen } from '@testing-library/react'
import Contact from './Contact'

test('renders Contact heading', () => {
  render(<Contact />)
  expect(screen.getByText('Contact')).toBeInTheDocument()
})

test('renders email link', () => {
  render(<Contact />)
  const emailLink = screen.getByRole('link', { name: /email/i })
  expect(emailLink).toHaveAttribute('href', 'mailto:ezethuf@gmail.com')
})

test('renders LinkedIn link', () => {
  render(<Contact />)
  const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
  expect(linkedinLink).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ezethu-fokazi-1786283b6/'
  )
})
