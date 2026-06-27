import { projects, skillGroups, certifications } from './content'

test('projects has 8 entries each with name, stack, and github', () => {
  expect(projects).toHaveLength(8)
  projects.forEach(p => {
    expect(p).toHaveProperty('name')
    expect(p).toHaveProperty('stack')
    expect(p).toHaveProperty('github')
  })
})

test('skillGroups has 4 groups each with label, variant, and skills array', () => {
  expect(skillGroups).toHaveLength(4)
  skillGroups.forEach(g => {
    expect(g).toHaveProperty('label')
    expect(g).toHaveProperty('variant')
    expect(Array.isArray(g.skills)).toBe(true)
  })
})

test('certifications has 2 entries each with name, issuer, and date', () => {
  expect(certifications).toHaveLength(2)
  certifications.forEach(c => {
    expect(c).toHaveProperty('name')
    expect(c).toHaveProperty('issuer')
    expect(c).toHaveProperty('date')
  })
})
