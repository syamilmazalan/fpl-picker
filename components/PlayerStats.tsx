'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Target, Calendar, Filter } from 'lucide-react'

interface PlayerStat {
  id: number
  name: string
  team: string
  position: string
  price: number
  form: number
  totalPoints: number
  goals: number
  assists: number
  cleanSheets: number
  bonus: number
  last5Games: number[]
}

const mockPlayerStats: PlayerStat[] = [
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
  },
  {
    id: 3,
    name: 'Kevin De Bruyne',
    team: 'Man City',
    position: 'MID',
    price: 12.5,
    form: 8.2,
    totalPoints: 15,
    goals: 0,
    assists: 2,
    cleanSheets: 0,
    bonus: 2,
    last5Games: [8, 7, 9, 6, 8]
  },
  {
    id: 4,
    name: 'Bukayo Saka',
    team: 'Arsenal',
    position: 'MID',
    price: 8.8,
    form: 7.5,
    totalPoints: 14,
    goals: 1,
    assists: 0,
    cleanSheets: 0,
    bonus: 1,
    last5Games: [6, 7, 8, 5, 7]
  },
  {
    id: 5,
    name: 'Alexander Isak',
    team: 'Newcastle',
    position: 'FWD',
    price: 7.8,
    form: 7.2,
    totalPoints: 13,
    goals: 1,
    assists: 0,
    cleanSheets: 0,
    bonus: 1,
    last5Games: [5, 7, 6, 8, 6]
  }
]

export default function PlayerStats() {
  const [sortBy, setSortBy] = useState('form')
  const [filterPosition, setFilterPosition] = useState('ALL')
  const [filterTeam, setFilterTeam] = useState('ALL')

  const sortedPlayers = [...mockPlayerStats].sort((a, b) => {
    switch (sortBy) {
      case 'form':
        return b.form - a.form
      case 'points':
        return b.totalPoints - a.totalPoints
      case 'price':
        return b.price - a.price
      case 'goals':
        return b.goals - a.goals
      default:
        return 0
    }
  })

  const filteredPlayers = sortedPlayers.filter(player => {
    if (filterPosition !== 'ALL' && player.position !== filterPosition) return false
    if (filterTeam !== 'ALL' && player.team !== filterTeam) return false
    return true
  })

  const getFormColor = (form: number) => {
    if (form >= 8) return 'text-green-600'
    if (form >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getFormIcon = (form: number) => {
    if (form >= 7) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (form >= 5) return <Target className="h-4 w-4 text-yellow-500" />
    return <TrendingDown className="h-4 w-4 text-red-500" />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Player Statistics</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="ALL">All Positions</option>
              <option value="GK">Goalkeepers</option>
              <option value="DEF">Defenders</option>
              <option value="MID">Midfielders</option>
              <option value="FWD">Forwards</option>
            </select>
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="form">Sort by Form</option>
            <option value="points">Sort by Points</option>
            <option value="price">Sort by Price</option>
            <option value="goals">Sort by Goals</option>
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Top Form Player</p>
              <p className="text-xl font-bold">Haaland (8.5)</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-200" />
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Most Goals</p>
              <p className="text-xl font-bold">Haaland (2)</p>
            </div>
            <Target className="h-8 w-8 text-green-200" />
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Most Assists</p>
              <p className="text-xl font-bold">De Bruyne (2)</p>
            </div>
            <Calendar className="h-8 w-8 text-purple-200" />
          </div>
        </div>
        
        <div className="card bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Best Value</p>
              <p className="text-xl font-bold">Saka (1.59)</p>
            </div>
            <TrendingUp className="h-8 w-8 text-yellow-200" />
          </div>
        </div>
      </div>

      {/* Players Table */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Player Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2">Player</th>
                <th className="text-left py-3 px-2">Team</th>
                <th className="text-left py-3 px-2">Pos</th>
                <th className="text-left py-3 px-2">Price</th>
                <th className="text-left py-3 px-2">Form</th>
                <th className="text-left py-3 px-2">Points</th>
                <th className="text-left py-3 px-2">G</th>
                <th className="text-left py-3 px-2">A</th>
                <th className="text-left py-3 px-2">CS</th>
                <th className="text-left py-3 px-2">B</th>
                <th className="text-left py-3 px-2">Last 5</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((player) => (
                <tr key={player.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium">{player.name}</td>
                  <td className="py-3 px-2 text-sm text-gray-600">{player.team}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      player.position === 'GK' ? 'bg-fpl-blue text-white' :
                      player.position === 'DEF' ? 'bg-fpl-green text-white' :
                      player.position === 'MID' ? 'bg-fpl-yellow text-fpl-blue' : 'bg-fpl-red text-white'
                    }`}>
                      {player.position}
                    </span>
                  </td>
                  <td className="py-3 px-2 font-medium">£{player.price}m</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center space-x-1">
                      {getFormIcon(player.form)}
                      <span className={`font-medium ${getFormColor(player.form)}`}>
                        {player.form}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-medium text-fpl-blue">{player.totalPoints}</td>
                  <td className="py-3 px-2 text-center">{player.goals}</td>
                  <td className="py-3 px-2 text-center">{player.assists}</td>
                  <td className="py-3 px-2 text-center">{player.cleanSheets}</td>
                  <td className="py-3 px-2 text-center">{player.bonus}</td>
                  <td className="py-3 px-2">
                    <div className="flex space-x-1">
                      {player.last5Games.map((score, index) => (
                        <div
                          key={index}
                          className={`w-6 h-6 rounded text-xs font-medium flex items-center justify-center ${
                            score >= 8 ? 'bg-green-100 text-green-700' :
                            score >= 6 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}
                        >
                          {score}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
