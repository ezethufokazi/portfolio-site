import { render, screen } from '@testing-library/react'
import SkillTag from './SkillTag'

test('renders the label', () => {
  render(<SkillTag label="Selenium" variant="tool" />)
  expect(screen.getByText('Selenium')).toBeInTheDocument()
})
