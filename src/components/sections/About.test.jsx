import { render, screen } from '@testing-library/react'
import About from './About'

test('renders About Me heading', () => {
  render(<About />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})

test('section has id="about"', () => {
  const { container } = render(<About />)
  expect(container.querySelector('#about')).toBeInTheDocument()
})
