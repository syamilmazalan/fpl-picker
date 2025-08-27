'use client'

import { useState } from 'react'
import { Calendar, TrendingUp, TrendingDown, Target, Clock } from 'lucide-react'

interface Fixture {
  id: number
  homeTeam: string
  awayTeam: string
  difficulty: number
  date: string
  time: string
  homeForm: number
  awayForm: number
  homeGoals: number
  awayGoals: number
  venue: string
}

const mockFixtures: Fixture[] = [
  {
    id: 1,
    homeTeam: 'Man City',
    awayTeam: 'Arsenal',
    difficulty: 4,
    date: '2024-01-15',
    time: '20:00',
    homeForm: 8.5,
    awayForm: 7.8,
    homeGoals: 2.8,
    awayGoals: 2.1,
    venue: 'Etihad Stadium'
  },
  {
    id: 2,
    homeTeam: 'Liverpool',
    awayTeam: 'Newcastle',
    difficulty: 3,
    date: '2024-01-16',
    time: '19:45',
    homeForm: 8.2,
    awayForm: 7.2,
    homeGoals: 2.5,
    awayGoals: 1.8,
    venue: 'Anfield'
  },
  {
    id: 3,
    homeTeam: 'Chelsea',
    awayTeam: 'Brighton',
    difficulty: 2,
    date: '2024-01-17',
    time: '20:00',
    homeForm: 6.8,
    awayForm: 7.5,
    homeGoals: 1.9,
    awayGoals: 2.0,
    venue: 'Stamford Bridge'
  },
  {
    id: 4,
    homeTeam: 'Tottenham',
    awayTeam: 'Man Utd',
    difficulty: 4,
    date: '2024-01-18',
    time: '20:00',
    homeForm: 7.2,
    awayForm: 6.5,
    homeGoals: 2.2,
    awayGoals: 1.7,
    venue: 'Tottenham Hotspur Stadium'
  },
  {
    id: 5,
    homeTeam: 'Aston Villa',
    awayTeam: 'West Ham',
    difficulty: 2,
    date: '2024-01-19',
    time: '15:00',
    homeForm: 7.8,
    awayForm: 6.2,
    homeGoals: 2.1,
    awayGoals: 1.5,
    venue: 'Villa Park'
  }
]

export default function FixtureAnalysis() {
  const [selectedTeam, setSelectedTeam] = useState('ALL')
  const [sortBy, setSortBy] = useState('date')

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

  const getDifficultyLabel = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Very Easy'
      case 2: return 'Easy'
      case 3: return 'Medium'
      case 4: return 'Hard'
      case 5: return 'Very Hard'
      default: return 'Unknown'
    }
  }

  const getFormColor = (form: number) => {
    if (form >= 8) return 'text-green-600'
    if (form >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredFixtures = mockFixtures.filter(fixture => {
    if (selectedTeam === 'ALL') return true
    return fixture.homeTeam === selectedTeam || fixture.awayTeam === selectedTeam
  })

  /**
   * Returns a sorted array of fixtures based on the selected sort criteria.
   * - If sortBy is 'date', sorts fixtures by ascending date.
   * - If sortBy is 'difficulty', sorts fixtures by ascending difficulty rating.
   * - If sortBy is 'homeForm', sorts fixtures by descending home team form.
   * - Defaults to no sorting if sortBy is unrecognized.
   */
  const sortedFixtures = [...filteredFixtures].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        // Sort by fixture date (earliest first)
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case 'difficulty':
        // Sort by fixture difficulty (easiest first)
        return a.difficulty - b.difficulty
      case 'homeForm':
        // Sort by home team form (highest first)
        return b.homeForm - a.homeForm
      default:
        // No sorting applied
        return 0
    }
  })

  /**
   * Get a sorted array of all unique team names from the fixtures.
   * Combines both home and away teams, removes duplicates, and sorts alphabetically.
   */
  const teams = Array.from(
    new Set([
      ...mockFixtures.map(f => f.homeTeam),
      ...mockFixtures.map(f => f.awayTeam)
    ])
  ).sort();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Fixture Analysis</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="ALL">All Teams</option>
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="date">Sort by Date</option>
            <option value="difficulty">Sort by Difficulty</option>
            <option value="homeForm">Sort by Home Form</option>
          </select>
        </div>
      </div>

      {/* Difficulty Legend */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Difficulty Ratings</h3>
        <div className="grid grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map(difficulty => (
            <div key={difficulty} className="text-center">
              <div className={`inline-flex items-center px-3 py-2 rounded-lg font-medium ${getDifficultyColor(difficulty)}`}>
                {difficulty}
              </div>
              <p className="text-xs text-gray-600 mt-1">{getDifficultyLabel(difficulty)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fixtures Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Easy Fixtures</p>
              <p className="text-2xl font-bold">
                {mockFixtures.filter(f => f.difficulty <= 2).length}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Medium Fixtures</p>
              <p className="text-2xl font-bold">
                {mockFixtures.filter(f => f.difficulty === 3).length}
              </p>
            </div>
            <Target className="h-8 w-8 text-yellow-200" />
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm">Hard Fixtures</p>
              <p className="text-2xl font-bold">
                {mockFixtures.filter(f => f.difficulty >= 4).length}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-200" />
          </div>
        </div>
      </div>

      {/* Fixtures Table */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Upcoming Fixtures</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2">Date</th>
                <th className="text-left py-3 px-2">Time</th>
                <th className="text-left py-3 px-2">Home Team</th>
                <th className="text-left py-3 px-2">Away Team</th>
                <th className="text-left py-3 px-2">Venue</th>
                <th className="text-left py-3 px-2">Difficulty</th>
                <th className="text-left py-3 px-2">Home Form</th>
                <th className="text-left py-3 px-2">Away Form</th>
                <th className="text-left py-3 px-2">Goals (H/A)</th>
              </tr>
            </thead>
            <tbody>
              {sortedFixtures.map((fixture) => (
                <tr key={fixture.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2">
                    <div className="text-sm font-medium">
                      {new Date(fixture.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-sm">{fixture.time}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-medium">{fixture.homeTeam}</td>
                  <td className="py-3 px-2 font-medium">{fixture.awayTeam}</td>
                  <td className="py-3 px-2">
                    <span className="text-sm text-gray-600">{fixture.venue}</span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(fixture.difficulty)}`}>
                      {fixture.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`font-medium ${getFormColor(fixture.homeForm)}`}>
                      {fixture.homeForm}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`font-medium ${getFormColor(fixture.awayForm)}`}>
                      {fixture.awayForm}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-sm">
                    {fixture.homeGoals.toFixed(1)} / {fixture.awayGoals.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Form Analysis */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Team Form Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map(team => {
            const homeFixtures = mockFixtures.filter(f => f.homeTeam === team)
            const awayFixtures = mockFixtures.filter(f => f.awayTeam === team)
            const avgHomeForm = homeFixtures.length > 0 ? 
              homeFixtures.reduce((sum, f) => sum + f.homeForm, 0) / homeFixtures.length : 0
            const avgAwayForm = awayFixtures.length > 0 ? 
              awayFixtures.reduce((sum, f) => sum + f.awayForm, 0) / awayFixtures.length : 0
            
            return (
              <div key={team} className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">{team}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Home Form:</span>
                    <span className={`font-medium ${getFormColor(avgHomeForm)}`}>
                      {avgHomeForm.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Away Form:</span>
                    <span className={`font-medium ${getFormColor(avgAwayForm)}`}>
                      {avgAwayForm.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fixtures:</span>
                    <span className="font-medium">{homeFixtures.length + awayFixtures.length}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
