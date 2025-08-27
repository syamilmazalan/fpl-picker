'use client'

import { useState } from 'react'
import { Plus, X, Shield, Zap, Target, Users, TrendingUp } from 'lucide-react'

interface Player {
  id: number
  name: string
  team: string
  position: string
  price: number
  form: number
  points: number
  selected: boolean
}

const mockPlayers: Player[] = [
  { id: 1, name: 'Erling Haaland', team: 'Man City', position: 'FWD', price: 14.0, form: 8.5, points: 18, selected: false },
  { id: 2, name: 'Mohamed Salah', team: 'Liverpool', position: 'MID', price: 13.0, form: 7.8, points: 16, selected: false },
  { id: 3, name: 'Kevin De Bruyne', team: 'Man City', position: 'MID', price: 12.5, form: 8.2, points: 15, selected: false },
  { id: 4, name: 'Bukayo Saka', team: 'Arsenal', position: 'MID', price: 8.8, form: 7.5, points: 14, selected: false },
  { id: 5, name: 'Alexander Isak', team: 'Newcastle', position: 'FWD', price: 7.8, form: 7.2, points: 13, selected: false },
]

export default function TeamBuilder() {
  const [players, setPlayers] = useState<Player[]>(mockPlayers)
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([])
  const [budget, setBudget] = useState(100.0)
  const [formation, setFormation] = useState('4-4-2')

  const addPlayer = (player: Player) => {
    if (selectedPlayers.length >= 15) return
    if (selectedPlayers.filter(p => p.position === player.position).length >= getMaxForPosition(player.position)) return
    
    const newPlayer = { ...player, selected: true }
    setSelectedPlayers([...selectedPlayers, newPlayer])
    setBudget(budget - player.price)
    
    setPlayers(players.map(p => 
      p.id === player.id ? { ...p, selected: true } : p
    ))
  }

  const removePlayer = (playerId: number) => {
    const player = selectedPlayers.find(p => p.id === playerId)
    if (player) {
      setBudget(budget + player.price)
      setSelectedPlayers(selectedPlayers.filter(p => p.id !== playerId))
      
      setPlayers(players.map(p => 
        p.id === playerId ? { ...p, selected: false } : p
      ))
    }
  }

  const getMaxForPosition = (position: string) => {
    switch (position) {
      case 'GK': return 2
      case 'DEF': return 5
      case 'MID': return 5
      case 'FWD': return 3
      default: return 0
    }
  }

  const getFormationCounts = () => {
    const counts = { GK: 0, DEF: 0, MID: 0, FWD: 0 }
    selectedPlayers.forEach(p => counts[p.position as keyof typeof counts]++)
    return counts
  }

  const formationCounts = getFormationCounts()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Team Builder</h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-600">
            Budget: <span className="font-semibold text-fpl-blue">£{budget.toFixed(1)}m</span>
          </div>
          <div className="text-sm text-gray-600">
            Players: <span className="font-semibold text-fpl-blue">{selectedPlayers.length}/15</span>
          </div>
        </div>
      </div>

      {/* Formation Selector */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Formation</h3>
        <div className="flex space-x-4">
          {['4-4-2', '4-3-3', '3-5-2', '5-3-2', '4-5-1'].map((f) => (
            <button
              key={f}
              onClick={() => setFormation(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                formation === f
                  ? 'bg-fpl-blue text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Team */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Your Team</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {selectedPlayers.map((player) => (
            <div key={player.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  player.position === 'GK' ? 'bg-fpl-blue' :
                  player.position === 'DEF' ? 'bg-fpl-green' :
                  player.position === 'MID' ? 'bg-fpl-yellow' : 'bg-fpl-red'
                }`} />
                <div>
                  <p className="font-medium text-sm">{player.name}</p>
                  <p className="text-xs text-gray-500">{player.team} • {player.position}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">£{player.price}m</span>
                <button
                  onClick={() => removePlayer(player.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {selectedPlayers.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No players selected yet. Start building your team!</p>
          </div>
        )}
      </div>

      {/* Available Players */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Available Players</h3>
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
                <th className="text-left py-3 px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {players.filter(p => !p.selected).map((player) => (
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
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{player.form}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-medium text-fpl-blue">{player.points}</td>
                  <td className="py-3 px-2">
                    <button
                      onClick={() => addPlayer(player)}
                      disabled={selectedPlayers.length >= 15 || budget < player.price}
                      className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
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
