import { render, screen } from '@testing-library/react'
import SectionHeading from './SectionHeading'

test('renders the title text', () => {
  render(<SectionHeading title="About Me" />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})
