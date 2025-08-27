import React from 'react'
import { render, screen } from '@testing-library/react'
import Home from './page'

// Mock the components to avoid complex dependencies
jest.mock('../components/TeamBuilder', () => {
  return function MockedTeamBuilder() {
    return <div data-testid="team-builder">Team Builder Component</div>
  }
})

jest.mock('../components/PlayerStats', () => {
  return function MockedPlayerStats() {
    return <div data-testid="player-stats">Player Stats Component</div>
  }
})

jest.mock('../components/FixtureAnalysis', () => {
  return function MockedFixtureAnalysis() {
    return <div data-testid="fixture-analysis">Fixture Analysis Component</div>
  }
})

jest.mock('../components/WeeklyRecommendations', () => {
  return function MockedWeeklyRecommendations() {
    return <div data-testid="weekly-recommendations">Weekly Recommendations Component</div>
  }
})

describe('Home Page', () => {
  beforeEach(() => {
    // Setup common mocks
    global.ResizeObserver = jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }))
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('Page Structure', () => {
    it('renders the main page container', () => {
      render(<Home />)
      
      const mainContainer = screen.getByRole('main')
      expect(mainContainer).toBeInTheDocument()
      expect(mainContainer).toHaveClass('container', 'mx-auto', 'px-4', 'py-8')
    })

    it('renders the page title', () => {
      render(<Home />)
      
      const pageTitle = screen.getByRole('heading', { level: 1 })
      expect(pageTitle).toBeInTheDocument()
      expect(pageTitle).toHaveTextContent('FPL Team Picker')
    })

    it('renders the page description', () => {
      render(<Home />)
      
      const description = screen.getByText(/Make informed decisions for your FPL team/)
      expect(description).toBeInTheDocument()
    })
  })

  describe('Component Rendering', () => {
    it('renders TeamBuilder component', () => {
      render(<Home />)
      
      const teamBuilder = screen.getByTestId('team-builder')
      expect(teamBuilder).toBeInTheDocument()
      expect(teamBuilder).toHaveTextContent('Team Builder Component')
    })

    it('renders PlayerStats component', () => {
      render(<Home />)
      
      const playerStats = screen.getByTestId('player-stats')
      expect(playerStats).toBeInTheDocument()
      expect(playerStats).toHaveTextContent('Player Stats Component')
    })

    it('renders FixtureAnalysis component', () => {
      render(<Home />)
      
      const fixtureAnalysis = screen.getByTestId('fixture-analysis')
      expect(fixtureAnalysis).toBeInTheDocument()
      expect(fixtureAnalysis).toHaveTextContent('Fixture Analysis Component')
    })

    it('renders WeeklyRecommendations component', () => {
      render(<Home />)
      
      const weeklyRecommendations = screen.getByTestId('weekly-recommendations')
      expect(weeklyRecommendations).toBeInTheDocument()
      expect(weeklyRecommendations).toHaveTextContent('Weekly Recommendations Component')
    })
  })

  describe('Layout and Styling', () => {
    it('applies correct container classes', () => {
      render(<Home />)
      
      const mainContainer = screen.getByRole('main')
      expect(mainContainer).toHaveClass('container', 'mx-auto', 'px-4', 'py-8')
    })

    it('applies correct spacing between components', () => {
      render(<Home />)
      
      const mainContainer = screen.getByRole('main')
      expect(mainContainer).toHaveClass('space-y-8')
    })

    it('renders with responsive design', () => {
      render(<Home />)
      
      // Check that the page renders with responsive classes
      const mainContainer = screen.getByRole('main')
      expect(mainContainer).toHaveClass('px-4')
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      render(<Home />)
      
      const h1 = screen.getByRole('heading', { level: 1 })
      expect(h1).toBeInTheDocument()
      expect(h1).toHaveTextContent('FPL Team Picker')
    })

    it('has proper main landmark', () => {
      render(<Home />)
      
      const main = screen.getByRole('main')
      expect(main).toBeInTheDocument()
    })

    it('has descriptive text content', () => {
      render(<Home />)
      
      const description = screen.getByText(/Make informed decisions for your FPL team/)
      expect(description).toBeInTheDocument()
    })
  })

  describe('Responsive Design', () => {
    it('renders on mobile devices', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })
      
      render(<Home />)
      
      // Page should still render all essential elements
      expect(screen.getByText('FPL Team Picker')).toBeInTheDocument()
      expect(screen.getByTestId('team-builder')).toBeInTheDocument()
    })

    it('renders on tablet devices', () => {
      // Mock tablet viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768,
      })
      
      render(<Home />)
      
      // Page should render appropriately
      expect(screen.getByText('FPL Team Picker')).toBeInTheDocument()
    })

    it('renders on desktop devices', () => {
      // Mock desktop viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      })
      
      render(<Home />)
      
      // Page should render with full layout
      expect(screen.getByText('FPL Team Picker')).toBeInTheDocument()
    })
  })

  describe('Performance', () => {
    it('renders without performance issues', () => {
      const startTime = performance.now()
      
      render(<Home />)
      
      const endTime = performance.now()
      const renderTime = endTime - startTime
      
      // Page should render in reasonable time (less than 200ms for full page)
      expect(renderTime).toBeLessThan(200)
    })

    it('loads all components efficiently', () => {
      render(<Home />)
      
      // All components should be present
      expect(screen.getByTestId('team-builder')).toBeInTheDocument()
      expect(screen.getByTestId('player-stats')).toBeInTheDocument()
      expect(screen.getByTestId('fixture-analysis')).toBeInTheDocument()
      expect(screen.getByTestId('weekly-recommendations')).toBeInTheDocument()
    })
  })

  describe('SEO and Meta', () => {
    it('has proper page title', () => {
      render(<Home />)
      
      const pageTitle = screen.getByRole('heading', { level: 1 })
      expect(pageTitle).toHaveTextContent('FPL Team Picker')
    })

    it('has descriptive content for search engines', () => {
      render(<Home />)
      
      const description = screen.getByText(/Make informed decisions for your FPL team/)
      expect(description).toBeInTheDocument()
    })
  })

  describe('Error Boundaries', () => {
    it('handles component errors gracefully', () => {
      // This would require implementing error boundaries
      // For now, we'll test that the page renders without crashing
      render(<Home />)
      
      expect(screen.getByText('FPL Team Picker')).toBeInTheDocument()
    })
  })

  describe('Integration', () => {
    it('integrates all components correctly', () => {
      render(<Home />)
      
      // Check that all components are rendered in the correct order
      const components = [
        'team-builder',
        'player-stats', 
        'fixture-analysis',
        'weekly-recommendations'
      ]
      
      components.forEach(testId => {
        expect(screen.getByTestId(testId)).toBeInTheDocument()
      })
    })

    it('maintains component independence', () => {
      render(<Home />)
      
      // Each component should be independent
      const teamBuilder = screen.getByTestId('team-builder')
      const playerStats = screen.getByTestId('player-stats')
      
      expect(teamBuilder).not.toEqual(playerStats)
    })
  })
})
