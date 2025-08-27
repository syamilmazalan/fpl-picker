'use client'

import { useState } from 'react'
import { Star, TrendingUp, Target, Zap, Users, Crown } from 'lucide-react'

interface Recommendation {
  id: number
  type: 'captain' | 'vice-captain' | 'transfer-in' | 'transfer-out' | 'bench' | 'start'
  player: string
  team: string
  position: string
  price: number
  form: number
  fixture: string
  difficulty: number
  reasoning: string
  confidence: number
}

const mockRecommendations: Recommendation[] = [
  {
    id: 1,
    type: 'captain',
    player: 'Erling Haaland',
    team: 'Man City',
    position: 'FWD',
    price: 14.0,
    form: 8.5,
    fixture: 'vs Arsenal (H)',
    difficulty: 4,
    reasoning: 'High form, home advantage, but tough fixture. Consider alternatives.',
    confidence: 7
  },
  {
    id: 2,
    type: 'vice-captain',
    player: 'Mohamed Salah',
    team: 'Liverpool',
    position: 'MID',
    price: 13.0,
    form: 7.8,
    fixture: 'vs Newcastle (H)',
    difficulty: 3,
    reasoning: 'Consistent performer, favorable home fixture.',
    confidence: 8
  },
  {
    id: 3,
    type: 'transfer-in',
    player: 'Bukayo Saka',
    team: 'Arsenal',
    position: 'MID',
    price: 8.8,
    form: 7.5,
    fixture: 'vs Man City (A)',
    difficulty: 4,
    reasoning: 'Good value, but tough away fixture this week.',
    confidence: 6
  },
  {
    id: 4,
    type: 'transfer-out',
    player: 'Marcus Rashford',
    team: 'Man Utd',
    position: 'MID',
    price: 8.5,
    form: 5.2,
    fixture: 'vs Tottenham (A)',
    difficulty: 4,
    reasoning: 'Poor form, difficult away fixture.',
    confidence: 8
  },
  {
    id: 5,
    type: 'start',
    player: 'Alexander Isak',
    team: 'Newcastle',
    position: 'FWD',
    price: 7.8,
    form: 7.2,
    fixture: 'vs Liverpool (A)',
    difficulty: 3,
    reasoning: 'Good form, but away fixture limits potential.',
    confidence: 7
  }
]

export default function WeeklyRecommendations() {
  const [filterType, setFilterType] = useState('ALL')
  const [sortBy, setSortBy] = useState('confidence')

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'captain': return 'bg-fpl-yellow text-fpl-blue'
      case 'vice-captain': return 'bg-fpl-blue text-white'
      case 'transfer-in': return 'bg-fpl-green text-white'
      case 'transfer-out': return 'bg-fpl-red text-white'
      case 'bench': return 'bg-gray-500 text-white'
      case 'start': return 'bg-blue-500 text-white'
      default: return 'bg-gray-400 text-white'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'captain': return <Crown className="h-4 w-4" />
      case 'vice-captain': return <Star className="h-4 w-4" />
      case 'transfer-in': return <TrendingUp className="h-4 w-4" />
      case 'transfer-out': return <TrendingUp className="h-4 w-4 rotate-180" />
      case 'bench': return <Users className="h-4 w-4" />
      case 'start': return <Target className="h-4 w-4" />
      default: return <Zap className="h-4 w-4" />
    }
  }

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'bg-green-100 text-green-800'
      case 2: return 'bg-blue-100 text-blue-800'
      case 3: return 'bg-yellow-100 text-yellow-800'
      case 4: return 'bg-orange-100 text-orange-800'
      case 5: return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 8) return 'text-green-600'
    if (confidence >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredRecommendations = mockRecommendations.filter(rec => {
    if (filterType === 'ALL') return true
    return rec.type === filterType
  })

  const sortedRecommendations = [...filteredRecommendations].sort((a, b) => {
    switch (sortBy) {
      case 'confidence':
        return b.confidence - a.confidence
      case 'form':
        return b.form - a.form
      case 'price':
        return b.price - a.price
      default:
        return 0
    }
  })

  const recommendationTypes = [
    { value: 'ALL', label: 'All Recommendations' },
    { value: 'captain', label: 'Captain Picks' },
    { value: 'vice-captain', label: 'Vice Captain' },
    { value: 'transfer-in', label: 'Transfer In' },
    { value: 'transfer-out', label: 'Transfer Out' },
    { value: 'start', label: 'Start' },
    { value: 'bench', label: 'Bench' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Weekly Recommendations</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-gray-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              {recommendationTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="confidence">Sort by Confidence</option>
            <option value="form">Sort by Form</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>
      </div>

      {/* AI Insights Summary */}
      <div className="card bg-gradient-to-r from-fpl-blue to-purple-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">AI Team Analysis</h3>
            <p className="text-fpl-green/90">
              Based on current form, fixtures, and historical performance, here are your personalized recommendations for GW38.
            </p>
          </div>
          <Zap className="h-12 w-12 text-fpl-yellow" />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-r from-fpl-yellow to-amber-500 text-fpl-blue">
          <div className="text-center">
            <p className="text-fpl-blue text-sm font-medium">Captain Pick</p>
            <p className="text-2xl font-bold">Haaland</p>
            <p className="text-xs text-fpl-blue/80">vs Arsenal (H)</p>
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-fpl-green to-emerald-600 text-white">
          <div className="text-center">
            <p className="text-white/90 text-sm font-medium">Best Transfer In</p>
            <p className="text-2xl font-bold">Saka</p>
            <p className="text-xs text-white/80">£8.8m</p>
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-fpl-red to-pink-600 text-white">
          <div className="text-center">
            <p className="text-white/90 text-sm font-medium">Transfer Out</p>
            <p className="text-2xl font-bold">Rashford</p>
            <p className="text-xs text-white/80">Poor form</p>
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="text-center">
            <p className="text-white/90 text-sm font-medium">Form Player</p>
            <p className="text-2xl font-bold">De Bruyne</p>
            <p className="text-xs text-white/80">8.2 form</p>
          </div>
        </div>
      </div>

      {/* Detailed Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Detailed Recommendations</h3>
        <div className="space-y-4">
          {sortedRecommendations.map((rec) => (
            <div key={rec.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(rec.type)}`}>
                    {getTypeIcon(rec.type)}
                    <span className="ml-1 capitalize">{rec.type.replace('-', ' ')}</span>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900">{rec.player}</h4>
                    <p className="text-sm text-gray-600">{rec.team} • {rec.position} • £{rec.price}m</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Fixture: {rec.fixture} 
                      <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(rec.difficulty)}`}>
                        {rec.difficulty}
                      </span>
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600">{rec.form}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span className={`text-sm font-medium ${getConfidenceColor(rec.confidence)}`}>
                      {rec.confidence}/10
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-sm text-gray-700">{rec.reasoning}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy Tips */}
      <div className="card bg-gradient-to-r from-gray-50 to-gray-100">
        <h3 className="text-lg font-semibold mb-4">Strategy Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Captain Strategy</h4>
            <p className="text-sm text-gray-600">
              Consider Haaland for captain despite tough fixture, or go with Salah for safer option.
            </p>
          </div>
          
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Transfer Strategy</h4>
            <p className="text-sm text-gray-600">
              Use your free transfer on Saka if you can afford him, otherwise save for next week.
            </p>
          </div>
          
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Form vs Fixture</h4>
            <p className="text-sm text-gray-600">
              Balance between players in good form and those with favorable fixtures.
            </p>
          </div>
          
          <div className="p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Differential Picks</h4>
            <p className="text-sm text-gray-600">
              Consider Isak or other differentials to gain ground on your mini-league rivals.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
