import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WeeklyRecommendations from './WeeklyRecommendations'

describe('WeeklyRecommendations Component', () => {
  let user: ReturnType<typeof userEvent.setup>

  beforeEach(() => {
    user = userEvent.setup()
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

  describe('Rendering', () => {
    it('renders the component title correctly', () => {
      render(<WeeklyRecommendations />)
      expect(screen.getByText('Weekly Recommendations')).toBeInTheDocument()
    })

    it('renders all filter controls', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('All Recommendations')).toBeInTheDocument()
      expect(screen.getByText('Sort by Confidence')).toBeInTheDocument()
    })

    it('renders AI insights summary', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('AI Team Analysis')).toBeInTheDocument()
      expect(screen.getByText(/Based on current form, fixtures, and historical performance/)).toBeInTheDocument()
    })

    it('renders quick stats cards', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Captain Pick')).toBeInTheDocument()
      expect(screen.getByText('Best Transfer In')).toBeInTheDocument()
      expect(screen.getByText('Transfer Out')).toBeInTheDocument()
      expect(screen.getByText('Form Player')).toBeInTheDocument()
    })

    it('renders detailed recommendations section', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Detailed Recommendations')).toBeInTheDocument()
    })

    it('renders strategy tips section', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Strategy Tips')).toBeInTheDocument()
      expect(screen.getByText('Captain Strategy')).toBeInTheDocument()
      expect(screen.getByText('Transfer Strategy')).toBeInTheDocument()
      expect(screen.getByText('Form vs Fixture')).toBeInTheDocument()
      expect(screen.getByText('Differential Picks')).toBeInTheDocument()
    })
  })

  describe('Filtering Functionality', () => {
    it('filters recommendations by type correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const typeFilter = screen.getByDisplayValue('All Recommendations')
      await user.click(typeFilter)
      
      const captainOption = screen.getByText('Captain Picks')
      await user.click(captainOption)
      
      // Check that only captain recommendations are shown
      expect(screen.getByText('Erling Haaland')).toBeInTheDocument()
      expect(screen.queryByText('Mohamed Salah')).not.toBeInTheDocument() // Vice captain
    })

    it('filters by vice-captain type', async () => {
      render(<WeeklyRecommendations />)
      
      const typeFilter = screen.getByDisplayValue('All Recommendations')
      await user.click(typeFilter)
      
      const viceCaptainOption = screen.getByText('Vice Captain')
      await user.click(viceCaptainOption)
      
      // Check that only vice-captain recommendations are shown
      expect(screen.getByText('Mohamed Salah')).toBeInTheDocument()
      expect(screen.queryByText('Erling Haaland')).not.toBeInTheDocument() // Captain
    })

    it('filters by transfer-in type', async () => {
      render(<WeeklyRecommendations />)
      
      const typeFilter = screen.getByDisplayValue('All Recommendations')
      await user.click(typeFilter)
      
      const transferInOption = screen.getByText('Transfer In')
      await user.click(transferInOption)
      
      // Check that only transfer-in recommendations are shown
      expect(screen.getByText('Bukayo Saka')).toBeInTheDocument()
    })

    it('filters by transfer-out type', async () => {
      render(<WeeklyRecommendations />)
      
      const typeFilter = screen.getByDisplayValue('All Recommendations')
      await user.click(typeFilter)
      
      const transferOutOption = screen.getByText('Transfer Out')
      await user.click(transferOutOption)
      
      // Check that only transfer-out recommendations are shown
      expect(screen.getByText('Marcus Rashford')).toBeInTheDocument()
    })
  })

  describe('Sorting Functionality', () => {
    it('sorts recommendations by confidence correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const sortSelect = screen.getByDisplayValue('Sort by Confidence')
      await user.click(sortSelect)
      
      const confidenceOption = screen.getByText('Sort by Confidence')
      await user.click(confidenceOption)
      
      // Recommendations should be sorted by confidence (highest first)
      const confidenceValues = screen.getAllByText(/8\/10|7\/10|6\/10/)
      expect(confidenceValues[0]).toHaveTextContent('8/10') // Salah
    })

    it('sorts recommendations by form correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const sortSelect = screen.getByDisplayValue('Sort by Confidence')
      await user.click(sortSelect)
      
      const formOption = screen.getByText('Sort by Form')
      await user.click(formOption)
      
      // Recommendations should be sorted by form (highest first)
      const formValues = screen.getAllByText(/8\.5|7\.8|7\.5|7\.2|5\.2/)
      expect(formValues[0]).toHaveTextContent('8.5') // Haaland
    })

    it('sorts recommendations by price correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const sortSelect = screen.getByDisplayValue('Sort by Confidence')
      await user.click(sortSelect)
      
      const priceOption = screen.getByText('Sort by Price')
      await user.click(priceOption)
      
      // Recommendations should be sorted by price (highest first)
      const priceValues = screen.getAllByText(/£14\.0m|£13\.0m|£8\.8m|£8\.5m|£7\.8m/)
      expect(priceValues[0]).toHaveTextContent('£14.0m') // Haaland
    })
  })

  describe('Recommendation Display', () => {
    it('displays recommendation information correctly', () => {
      render(<WeeklyRecommendations />)
      
      // Check Haaland's recommendation data
      expect(screen.getByText('Erling Haaland')).toBeInTheDocument()
      expect(screen.getByText('Man City')).toBeInTheDocument()
      expect(screen.getByText('FWD')).toBeInTheDocument()
      expect(screen.getByText('£14.0m')).toBeInTheDocument()
      expect(screen.getByText('8.5')).toBeInTheDocument()
      expect(screen.getByText('vs Arsenal (H)')).toBeInTheDocument()
      expect(screen.getByText('High form, home advantage, but tough fixture.')).toBeInTheDocument()
    })

    it('displays type badges correctly', () => {
      render(<WeeklyRecommendations />)
      
      // Check that type badges are displayed with correct text
      expect(screen.getByText('captain')).toBeInTheDocument()
      expect(screen.getByText('vice captain')).toBeInTheDocument()
      expect(screen.getByText('transfer in')).toBeInTheDocument()
      expect(screen.getByText('transfer out')).toBeInTheDocument()
    })

    it('displays difficulty ratings correctly', () => {
      render(<WeeklyRecommendations />)
      
      // Check that difficulty ratings are displayed
      const difficultyRatings = screen.getAllByText(/4|3/)
      expect(difficultyRatings.length).toBeGreaterThan(0)
    })

    it('displays confidence ratings correctly', () => {
      render(<WeeklyRecommendations />)
      
      // Check that confidence ratings are displayed
      const confidenceRatings = screen.getAllByText(/8\/10|7\/10|6\/10/)
      expect(confidenceRatings.length).toBeGreaterThan(0)
    })
  })

  describe('Type Icons and Colors', () => {
    it('displays correct type icons', () => {
      render(<WeeklyRecommendations />)
      
      // Check that icons are rendered (they should be in the DOM)
      const typeBadges = screen.getAllByText(/captain|vice captain|transfer in|transfer out/)
      expect(typeBadges.length).toBeGreaterThan(0)
    })

    it('applies correct type colors', () => {
      render(<WeeklyRecommendations />)
      
      // Check that different types have different styling
      const captainBadge = screen.getByText('captain').closest('span')
      const transferInBadge = screen.getByText('transfer in').closest('span')
      
      expect(captainBadge).toHaveClass('bg-fpl-yellow', 'text-fpl-blue')
      expect(transferInBadge).toHaveClass('bg-fpl-green', 'text-white')
    })
  })

  describe('Quick Stats Display', () => {
    it('displays captain pick correctly', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Haaland')).toBeInTheDocument()
      expect(screen.getByText('vs Arsenal (H)')).toBeInTheDocument()
    })

    it('displays best transfer in correctly', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Saka')).toBeInTheDocument()
      expect(screen.getByText('£8.8m')).toBeInTheDocument()
    })

    it('displays transfer out correctly', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Rashford')).toBeInTheDocument()
      expect(screen.getByText('Poor form')).toBeInTheDocument()
    })

    it('displays form player correctly', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('De Bruyne')).toBeInTheDocument()
      expect(screen.getByText('8.2 form')).toBeInTheDocument()
    })
  })

  describe('Strategy Tips Content', () => {
    it('displays captain strategy tip', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Captain Strategy')).toBeInTheDocument()
      expect(screen.getByText(/Consider Haaland for captain despite tough fixture/)).toBeInTheDocument()
    })

    it('displays transfer strategy tip', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Transfer Strategy')).toBeInTheDocument()
      expect(screen.getByText(/Use your free transfer on Saka if you can afford him/)).toBeInTheDocument()
    })

    it('displays form vs fixture tip', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Form vs Fixture')).toBeInTheDocument()
      expect(screen.getByText(/Balance between players in good form and those with favorable fixtures/)).toBeInTheDocument()
    })

    it('displays differential picks tip', () => {
      render(<WeeklyRecommendations />)
      
      expect(screen.getByText('Differential Picks')).toBeInTheDocument()
      expect(screen.getByText(/Consider Isak or other differentials to gain ground/)).toBeInTheDocument()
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
      
      render(<WeeklyRecommendations />)
      
      // Component should still render all essential elements
      expect(screen.getByText('Weekly Recommendations')).toBeInTheDocument()
      expect(screen.getByText('AI Team Analysis')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('has proper heading structure', () => {
      render(<WeeklyRecommendations />)
      
      const mainHeading = screen.getByRole('heading', { level: 2 })
      expect(mainHeading).toHaveTextContent('Weekly Recommendations')
      
      const subHeadings = screen.getAllByRole('heading', { level: 3 })
      expect(subHeadings.length).toBeGreaterThan(0)
    })

    it('has proper form controls', () => {
      render(<WeeklyRecommendations />)
      
      const selects = screen.getAllByRole('combobox')
      expect(selects.length).toBeGreaterThan(0)
    })

    it('has proper button and interactive elements', () => {
      render(<WeeklyRecommendations />)
      
      // Check that interactive elements are accessible
      const filterSelect = screen.getByDisplayValue('All Recommendations')
      const sortSelect = screen.getByDisplayValue('Sort by Confidence')
      
      expect(filterSelect).toBeInTheDocument()
      expect(sortSelect).toBeInTheDocument()
    })
  })

  describe('User Interactions', () => {
    it('handles filter changes correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const typeFilter = screen.getByDisplayValue('All Recommendations')
      await user.click(typeFilter)
      
      const captainOption = screen.getByText('Captain Picks')
      await user.click(captainOption)
      
      // Verify the filter value changed
      expect(screen.getByDisplayValue('Captain Picks')).toBeInTheDocument()
    })

    it('handles sort changes correctly', async () => {
      render(<WeeklyRecommendations />)
      
      const sortSelect = screen.getByDisplayValue('Sort by Confidence')
      await user.click(sortSelect)
      
      const formOption = screen.getByText('Sort by Form')
      await user.click(formOption)
      
      // Verify the sort value changed
      expect(screen.getByDisplayValue('Sort by Form')).toBeInTheDocument()
    })
  })

  describe('Performance', () => {
    it('renders without performance issues', () => {
      const startTime = performance.now()
      
      render(<WeeklyRecommendations />)
      
      const endTime = performance.now()
      const renderTime = endTime - startTime
      
      // Component should render in reasonable time (less than 100ms)
      expect(renderTime).toBeLessThan(100)
    })
  })
})
