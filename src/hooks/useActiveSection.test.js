import { renderHook } from '@testing-library/react'
import useActiveSection from './useActiveSection'

// Mock IntersectionObserver — jsdom doesn't implement it
const mockObserve = vi.fn()
const mockDisconnect = vi.fn()

beforeEach(() => {
  // Create mock DOM elements
  const sectionIds = ['hero', 'about', 'skills']
  sectionIds.forEach((id) => {
    const el = document.createElement('div')
    el.id = id
    document.body.appendChild(el)
  })

  global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
    observe: mockObserve,
    disconnect: mockDisconnect,
  }))
})

afterEach(() => {
  document.body.innerHTML = ''
  mockObserve.mockClear()
  mockDisconnect.mockClear()
})

test('returns the first sectionId as default active section', () => {
  const { result } = renderHook(() =>
    useActiveSection(['hero', 'about', 'skills'])
  )
  expect(result.current).toBe('hero')
})

test('calls observe for each section id', () => {
  renderHook(() => useActiveSection(['hero', 'about', 'skills']))
  expect(mockObserve).toHaveBeenCalledTimes(3)
})
