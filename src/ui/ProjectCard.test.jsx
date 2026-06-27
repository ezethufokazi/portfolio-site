import { render, screen } from '@testing-library/react'
import ProjectCard from './ProjectCard'

test('renders name, stack and GitHub link', () => {
  render(
    <ProjectCard
      name="OpenCart Automation"
      stack="Selenium · Java"
      github="https://github.com/ezethufokazi/OpenCart-Automation"
    />
  )
  expect(screen.getByText('OpenCart Automation')).toBeInTheDocument()
  expect(screen.getByText('Selenium · Java')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
    'href',
    'https://github.com/ezethufokazi/OpenCart-Automation'
  )
})

test('GitHub link has target="_blank" and rel="noopener noreferrer"', () => {
  render(
    <ProjectCard
      name="Test Project"
      stack="Test Stack"
      github="https://github.com/test/repo"
    />
  )
  const link = screen.getByRole('link', { name: /github/i })
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})
