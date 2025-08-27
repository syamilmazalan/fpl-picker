import React, { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { UserEvent } from '@testing-library/user-event'

// Mock data for testing
export const mockPlayerStats = [
  {
    id: 1,
    name: 'Erling Haaland',
    team: 'Man City',
    position: 'FWD',
    price: 14.0,
    form: 8.5,
    totalPoints: 18,
    goals: 2,
    assists: 0,
    cleanSheets: 0,
    bonus: 3,
    last5Games: [8, 6, 9, 7, 8]
  },
  {
    id: 2,
    name: 'Mohamed Salah',
    team: 'Liverpool',
    position: 'MID',
    price: 13.0,
    form: 7.8,
    totalPoints: 16,
    goals: 1,
    assists: 1,
    cleanSheets: 0,
    bonus: 2,
    last5Games: [7, 8, 6, 9, 7]
  }
]

export const mockRecommendations = [
  {
    id: 1,
    type: 'captain' as const,
    player: 'Erling Haaland',
    team: 'Man City',
    position: 'FWD',
    price: 14.0,
    form: 8.5,
    fixture: 'vs Arsenal (H)',
    difficulty: 4,
    reasoning: 'High form, home advantage, but tough fixture.',
    confidence: 7
  },
  {
    id: 2,
    type: 'vice-captain' as const,
    player: 'Mohamed Salah',
    team: 'Liverpool',
    position: 'MID',
    price: 13.0,
    form: 7.8,
    fixture: 'vs Newcastle (H)',
    difficulty: 3,
    reasoning: 'Consistent performer, favorable home fixture.',
    confidence: 8
  }
]

export const mockFixtures = [
  {
    id: 1,
    homeTeam: 'Man City',
    awayTeam: 'Arsenal',
    homeForm: 8.2,
    awayForm: 7.5,
    difficulty: 4,
    date: '2024-01-15',
    time: '20:00',
    venue: 'Etihad Stadium'
  },
  {
    id: 2,
    homeTeam: 'Liverpool',
    awayTeam: 'Newcastle',
    homeForm: 8.0,
    awayForm: 6.8,
    difficulty: 3,
    date: '2024-01-16',
    time: '19:45',
    venue: 'Anfield'
  }
]

export const mockTeam = {
  formation: '4-4-2',
  budget: 100.0,
  players: [
    { id: 1, name: 'Haaland', position: 'FWD', price: 14.0, team: 'Man City' },
    { id: 2, name: 'Salah', position: 'MID', price: 13.0, team: 'Liverpool' }
  ],
  remainingBudget: 73.0
}

// Custom render function with providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  wrapper?: React.ComponentType<{ children: React.ReactNode }>
}

const customRender = (
  ui: ReactElement,
  options: CustomRenderOptions = {}
) => {
  const { wrapper: CustomWrapper, ...renderOptions } = options

  if (CustomWrapper) {
    return render(ui, { wrapper: CustomWrapper, ...renderOptions })
  }

  return render(ui, renderOptions)
}

// Re-export everything
export * from '@testing-library/react'
export { customRender as render }

// Helper functions for common test operations
export const selectOption = async (user: UserEvent, selectElement: HTMLElement, optionValue: string) => {
  await user.click(selectElement)
  const option = selectElement.querySelector(`option[value="${optionValue}"]`) as HTMLOptionElement
  if (option) {
    await user.click(option)
  }
}

export const waitForElementToBeRemoved = (element: HTMLElement) => {
  return new Promise<void>((resolve) => {
    const observer = new MutationObserver(() => {
      if (!document.contains(element)) {
        observer.disconnect()
        resolve()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  })
}

// Mock IntersectionObserver
export const mockIntersectionObserver = () => {
  global.IntersectionObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }))
}

// Mock ResizeObserver
export const mockResizeObserver = () => {
  global.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }))
}

// Setup common mocks
export const setupCommonMocks = () => {
  mockIntersectionObserver()
  mockResizeObserver()
}
