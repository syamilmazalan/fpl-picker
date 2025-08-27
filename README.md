# FPL Team Picker

A comprehensive Fantasy Premier League team picker application built with Next.js, React, and TypeScript. This app helps you make informed decisions for your FPL team each week with data-driven insights and AI-powered recommendations.

## 🚀 Features

### 🏗️ Team Builder
- **Interactive team construction** with budget constraints
- **Formation selector** (4-4-2, 4-3-3, 3-5-2, etc.)
- **Player management** with add/remove functionality
- **Real-time budget tracking** and validation
- **Position-based limits** (2 GK, 5 DEF, 5 MID, 3 FWD)

### 📊 Player Statistics
- **Comprehensive player data** including form, points, goals, assists
- **Advanced filtering** by position, team, and performance metrics
- **Sorting options** by form, points, price, and goals
- **Visual form indicators** with color-coded performance ratings
- **Last 5 games performance** tracking

### 📅 Fixture Analysis
- **Upcoming fixtures** with difficulty ratings (1-5 scale)
- **Team form analysis** for home and away performances
- **Fixture difficulty legend** with color coding
- **Team-specific filtering** and sorting options
- **Goal scoring predictions** based on current form

### 🎯 Weekly Recommendations
- **AI-powered suggestions** for captain picks
- **Transfer recommendations** (in/out)
- **Confidence ratings** for each recommendation
- **Strategic insights** and reasoning
- **Form vs fixture analysis**
- **Differential pick suggestions**

### 🎨 Modern UI/UX
- **Responsive design** that works on all devices
- **FPL-themed color scheme** with official brand colors
- **Interactive components** with hover effects and animations
- **Clean, intuitive interface** following modern design principles
- **Real-time updates** and dynamic content

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom FPL color palette
- **Icons**: Lucide React for consistent iconography
- **State Management**: React hooks (useState, useEffect)
- **Build Tool**: Next.js built-in bundler
- **Development**: ESLint, TypeScript compiler
- **Testing**: Jest, React Testing Library, TypeScript testing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd fpl-picker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🧪 Testing

### Testing Infrastructure

The app uses a comprehensive testing setup with:

- **Jest**: JavaScript testing framework
- **React Testing Library**: React component testing utilities
- **TypeScript**: Type-safe testing with ts-jest
- **Coverage Reporting**: Built-in coverage analysis
- **Mock System**: Comprehensive mocking for Next.js and browser APIs

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests for CI/CD
npm run test:ci

# Debug tests with detailed output
npm run test:debug

# Update test snapshots
npm run test:update
```

### Test Coverage

The testing setup provides comprehensive coverage:

- **Components**: All React components are tested
- **User Interactions**: Click, type, and navigation testing
- **State Management**: Component state and props testing
- **Responsive Design**: Mobile and desktop viewport testing
- **Accessibility**: ARIA labels and semantic HTML testing
- **Error Handling**: Component error states and edge cases
- **Performance**: Render time and optimization testing

### Test Structure

```
__tests__/
├── setup/
│   └── test-setup.ts          # Global test configuration
├── utils/
│   └── test-utils.tsx         # Common testing utilities
components/
├── PlayerStats.test.tsx        # PlayerStats component tests
├── WeeklyRecommendations.test.tsx # WeeklyRecommendations tests
├── TeamBuilder.test.tsx        # TeamBuilder component tests
└── FixtureAnalysis.test.tsx    # FixtureAnalysis tests
app/
└── page.test.tsx               # Main page tests
```

### Writing Tests

#### Component Test Example

```typescript
import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PlayerStats from './PlayerStats'

describe('PlayerStats Component', () => {
  let user: ReturnType<typeof userEvent.setup>

  beforeEach(() => {
    user = userEvent.setup()
  })

  it('renders player statistics correctly', () => {
    render(<PlayerStats />)
    
    expect(screen.getByText('Player Statistics')).toBeInTheDocument()
    expect(screen.getByText('Player Performance')).toBeInTheDocument()
  })

  it('filters players by position', async () => {
    render(<PlayerStats />)
    
    const positionFilter = screen.getByDisplayValue('All Positions')
    await user.click(positionFilter)
    
    const midfielderOption = screen.getByText('Midfielders')
    await user.click(midfielderOption)
    
    // Verify filtering works
    expect(screen.getByText('Mohamed Salah')).toBeInTheDocument()
  })
})
```

#### Testing User Interactions

```typescript
it('handles form submissions correctly', async () => {
  render(<TeamBuilder />)
  
  const searchInput = screen.getByPlaceholderText(/Search players/)
  await user.type(searchInput, 'Haaland')
  
  expect(searchInput).toHaveValue('Haaland')
})
```

#### Testing Responsive Design

```typescript
it('renders on mobile devices', () => {
  // Mock mobile viewport
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: 375,
  })
  
  render(<PlayerStats />)
  
  // Component should still render all essential elements
  expect(screen.getByText('Player Statistics')).toBeInTheDocument()
})
```

### Testing Best Practices

#### 1. Test Structure
- **Describe blocks**: Group related tests logically
- **Test names**: Use descriptive, action-oriented names
- **Setup/teardown**: Use beforeEach/afterEach for common setup

#### 2. Component Testing
- **Render testing**: Verify components render without crashing
- **Props testing**: Test component behavior with different props
- **State testing**: Verify component state changes correctly
- **Event testing**: Test user interactions and callbacks

#### 3. Accessibility Testing
- **Semantic HTML**: Verify proper heading structure
- **ARIA labels**: Test screen reader compatibility
- **Keyboard navigation**: Test tab order and keyboard shortcuts
- **Color contrast**: Verify text readability

#### 4. Performance Testing
- **Render time**: Measure component render performance
- **Memory usage**: Test for memory leaks
- **Bundle size**: Monitor test bundle size

### Mock Data and Utilities

The testing setup includes comprehensive mock data:

```typescript
// From test-utils.tsx
export const mockPlayerStats = [
  {
    id: 1,
    name: 'Erling Haaland',
    team: 'Man City',
    position: 'FWD',
    price: 14.0,
    form: 8.5,
    totalPoints: 18,
    // ... other properties
  }
]

export const mockRecommendations = [
  {
    id: 1,
    type: 'captain' as const,
    player: 'Erling Haaland',
    // ... other properties
  }
]
```

### Coverage Requirements

The testing setup enforces strict coverage requirements:

- **Branches**: 80% minimum coverage
- **Functions**: 80% minimum coverage  
- **Lines**: 80% minimum coverage
- **Statements**: 80% minimum coverage

### Continuous Integration

Tests are configured for CI/CD environments:

```bash
# CI test command
npm run test:ci

# Generates coverage reports
# Enforces coverage thresholds
# Runs in headless mode
```

## 🎨 Customization

### Colors
The app uses a custom FPL color palette defined in `tailwind.config.js`:
- `fpl-blue`: #37003c (Primary brand color)
- `fpl-green`: #00ff85 (Accent color)
- `fpl-red`: #ff2882 (Warning/error color)
- `fpl-yellow`: #ffd700 (Highlight color)

### Components
All components are modular and can be easily customized:
- `TeamBuilder.tsx` - Main team construction interface
- `PlayerStats.tsx` - Player statistics and analysis
- `FixtureAnalysis.tsx` - Fixture difficulty and analysis
- `WeeklyRecommendations.tsx` - AI recommendations

## 📱 Responsive Design

The app is fully responsive and optimized for:
- **Desktop**: Full-featured interface with all components visible
- **Tablet**: Optimized layout with collapsible sections
- **Mobile**: Touch-friendly interface with mobile-first design

## 🔮 Future Enhancements

- **Real FPL API integration** for live data
- **User authentication** and team saving
- **Mini-league integration** and comparison tools
- **Advanced analytics** and performance tracking
- **Push notifications** for deadline reminders
- **Dark mode** support
- **Export functionality** for team sharing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Workflow

#### 1. Code Changes
- Make your changes in the appropriate component
- Follow the existing code style and patterns
- Add TypeScript types for new functionality

#### 2. Testing
- Write tests for new functionality
- Ensure existing tests still pass
- Maintain minimum coverage requirements

#### 3. Quality Checks
- Run linting: `npm run lint`
- Run tests: `npm test`
- Check coverage: `npm run test:coverage`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Fantasy Premier League** for the game concept
- **Next.js team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icons
- **Jest & React Testing Library** for comprehensive testing

## 📞 Support

If you have any questions or need help with the app, please:
1. Check the [Issues](issues) page for existing solutions
2. Create a new issue with detailed description
3. Contact the development team

---

## 🏗️ Technical Architecture

### Project Structure
```
fpl-picker/
├── app/                    # Next.js 13+ app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Main page component
│   └── page.test.tsx      # Main page tests
├── components/             # Reusable React components
│   ├── TeamBuilder.tsx    # Team construction interface
│   ├── TeamBuilder.test.tsx # TeamBuilder tests
│   ├── PlayerStats.tsx    # Player statistics display
│   ├── PlayerStats.test.tsx # PlayerStats tests
│   ├── FixtureAnalysis.tsx # Fixture difficulty analysis
│   ├── FixtureAnalysis.test.tsx # FixtureAnalysis tests
│   ├── WeeklyRecommendations.tsx # AI recommendations
│   └── WeeklyRecommendations.test.tsx # WeeklyRecommendations tests
├── __tests__/              # Testing infrastructure
│   ├── setup/
│   │   └── test-setup.ts  # Global test configuration
│   └── utils/
│       └── test-utils.tsx # Common testing utilities
├── jest.config.js          # Jest configuration
├── package.json            # Dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

### Component Architecture

#### Core Components
- **`TeamBuilder.tsx`**: Manages team state, player selection, and budget constraints
- **`PlayerStats.tsx`**: Displays player data with filtering and sorting capabilities
- **`FixtureAnalysis.tsx`**: Shows upcoming fixtures with difficulty ratings
- **`WeeklyRecommendations.tsx`**: Provides AI-powered suggestions and insights

#### State Management
The app uses React hooks for state management:
- **Local State**: `useState` for component-specific data
- **Derived State**: Computed values based on other state
- **No Global State**: Each component manages its own state independently

#### Data Flow
1. **Mock Data**: Currently uses static data arrays for development
2. **Component Props**: Data passed down through component hierarchy
3. **Event Handlers**: User interactions trigger state updates
4. **Re-renders**: React automatically updates UI when state changes

## 🛠️ Development Workflow

### Setting Up Development Environment

1. **Prerequisites**
   - Node.js 18+ and npm
   - Git for version control
   - VS Code (recommended) with extensions:
     - ESLint
     - Prettier
     - Tailwind CSS IntelliSense
     - TypeScript and JavaScript Language Features

2. **Environment Setup**
   ```bash
   # Install dependencies
   npm install
   
   # Start development server
   npm run dev
   
   # Run linting
   npm run lint
   
   # Run tests
   npm test
   
   # Build for production
   npm run build
   ```

### Code Style and Standards

#### TypeScript
- **Strict Mode**: Enabled for type safety
- **Interfaces**: Define data structures (e.g., `PlayerStat`, `Team`)
- **Type Annotations**: Use explicit types for function parameters and return values
- **Generic Types**: Utilize React's built-in types (`React.FC`, `React.PropsWithChildren`)

#### React Best Practices
- **Functional Components**: Use function components with hooks
- **Props Interface**: Define prop types using TypeScript interfaces
- **Event Handlers**: Use proper typing for event handlers
- **Conditional Rendering**: Use ternary operators or logical AND for conditional JSX

#### CSS and Styling
- **Tailwind CSS**: Utility-first approach with custom color palette
- **Component Classes**: Use semantic class names and consistent spacing
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Custom Colors**: Extend Tailwind with FPL brand colors

### Adding New Features

#### 1. Create New Component
```typescript
// components/NewFeature.tsx
'use client'

import { useState } from 'react'

interface NewFeatureProps {
  title: string
  data: any[]
}

export default function NewFeature({ title, data }: NewFeatureProps) {
  const [state, setState] = useState('')
  
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {/* Component content */}
    </div>
  )
}
```

#### 2. Add to Main Page
```typescript
// app/page.tsx
import NewFeature from '@/components/NewFeature'

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Existing components */}
      <NewFeature title="New Feature" data={[]} />
    </main>
  )
}
```

#### 3. Update Types (if needed)
```typescript
// Add to existing interfaces or create new ones
interface NewDataType {
  id: number
  name: string
  // ... other properties
}
```

#### 4. Write Tests
```typescript
// components/NewFeature.test.tsx
import React from 'react'
import { render, screen } from '@testing-library/react'
import NewFeature from './NewFeature'

describe('NewFeature Component', () => {
  it('renders correctly', () => {
    render(<NewFeature title="Test" data={[]} />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
})
```

### Testing and Debugging

#### Development Tools
- **React Developer Tools**: Browser extension for component inspection
- **Next.js DevTools**: Built-in development features
- **TypeScript Compiler**: Catches type errors during development
- **ESLint**: Identifies code quality issues
- **Jest**: Comprehensive testing framework

#### Common Debugging Patterns
```typescript
// Console logging for debugging
console.log('Component state:', state)
console.log('Props received:', props)

// Conditional rendering for debugging
{process.env.NODE_ENV === 'development' && (
  <div className="debug-info">
    <pre>{JSON.stringify(data, null, 2)}</pre>
  </div>
)}
```

#### Error Boundaries
```typescript
// Add error boundaries for production
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }
    return this.props.children
  }
}
```

## 🔧 Configuration Files

### Tailwind CSS (`tailwind.config.js`)
```javascript
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'fpl-blue': '#37003c',
        'fpl-green': '#00ff85',
        'fpl-red': '#ff2882',
        'fpl-yellow': '#ffd700',
      },
    },
  },
  plugins: [],
}
```

### TypeScript (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### Next.js (`next.config.js`)
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  // Add custom webpack config if needed
  // webpack: (config) => {
  //   config.resolve.fallback = { fs: false }
  //   return config
  // },
}

module.exports = nextConfig
```

### Jest (`jest.config.js`)
```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup/test-setup.ts'],
  testEnvironment: 'jsdom',
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'app/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
}

module.exports = createJestConfig(customJestConfig)
```

## 📊 Data Management

### Current Data Structure
- **Mock Data**: Static arrays in component files
- **Player Data**: Includes form, points, goals, assists, etc.
- **Team Data**: Formation constraints and budget limits
- **Fixture Data**: Difficulty ratings and team performance

### Future Data Integration
```typescript
// Example API integration structure
interface FPLApiResponse {
  players: PlayerStat[]
  teams: Team[]
  fixtures: Fixture[]
}

async function fetchFPLData(): Promise<FPLApiResponse> {
  const response = await fetch('/api/fpl-data')
  return response.json()
}

// Usage in components
const [data, setData] = useState<FPLApiResponse | null>(null)

useEffect(() => {
  fetchFPLData().then(setData)
}, [])
```

### State Persistence
```typescript
// Local storage for user preferences
const [team, setTeam] = useState(() => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('fpl-team')
    return saved ? JSON.parse(saved) : defaultTeam
  }
  return defaultTeam
})

useEffect(() => {
  localStorage.setItem('fpl-team', JSON.stringify(team))
}, [team])
```

## 🚀 Performance Optimization

### Code Splitting
- **Dynamic Imports**: Lazy load components when needed
- **Route-based Splitting**: Next.js automatic code splitting
- **Component-level Splitting**: Use `React.lazy()` for heavy components

### Memoization
```typescript
// Memoize expensive calculations
const sortedPlayers = useMemo(() => {
  return [...players].sort((a, b) => b.form - a.form)
}, [players, sortBy])

// Memoize callback functions
const handleSort = useCallback((newSortBy: string) => {
  setSortBy(newSortBy)
}, [])
```

### Image Optimization
```typescript
// Use Next.js Image component for optimization
import Image from 'next/image'

<Image
  src="/player-avatar.jpg"
  alt="Player Avatar"
  width={48}
  height={48}
  className="rounded-full"
/>
```

## 🔒 Security Considerations

### Input Validation
```typescript
// Validate user inputs
const validatePlayerSelection = (player: PlayerStat, team: Team) => {
  if (team.players.length >= 15) {
    throw new Error('Team is full')
  }
  if (team.budget < player.price) {
    throw new Error('Insufficient budget')
  }
  return true
}
```

### XSS Prevention
- **React's built-in protection**: Automatically escapes user input
- **Sanitize data**: Clean any external data before rendering
- **Content Security Policy**: Implement CSP headers in production

## 📱 Mobile Optimization

### Touch Interactions
```typescript
// Mobile-friendly touch targets
<button className="min-h-[44px] min-w-[44px] touch-manipulation">
  Add Player
</button>
```

### Responsive Breakpoints
```css
/* Mobile-first approach */
.container {
  @apply px-4 py-2;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    @apply px-6 py-4;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    @apply px-8 py-6;
  }
}
```

## 🌐 Deployment

### Build Process
```bash
# Build for production
npm run build

# Start production server
npm run start

# Or deploy to Vercel
vercel --prod
```

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_FPL_API_KEY=your_api_key_here
```

### Production Considerations
- **Bundle Analysis**: Use `@next/bundle-analyzer` for optimization
- **Performance Monitoring**: Implement Core Web Vitals tracking
- **Error Tracking**: Add error reporting (Sentry, LogRocket, etc.)
- **CDN**: Use CDN for static assets and API responses

---

**Happy FPL managing! 🏆⚽**
