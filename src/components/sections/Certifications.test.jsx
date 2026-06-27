import { render, screen } from '@testing-library/react'
import Certifications from './Certifications'

test('renders Certifications heading', () => {
  render(<Certifications />)
  expect(screen.getByText('Certifications')).toBeInTheDocument()
})

test('renders both certifications', () => {
  render(<Certifications />)
  expect(screen.getByText('Manual Software Testing')).toBeInTheDocument()
  expect(screen.getByText('Selenium WebDriver with Java')).toBeInTheDocument()
})
