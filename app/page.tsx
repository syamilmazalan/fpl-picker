'use client'

import { useState, useEffect } from 'react'
import { Trophy, Users, TrendingUp, Calendar, Target, Zap } from 'lucide-react'
import TeamBuilder from '../components/TeamBuilder'
import PlayerStats from '../components/PlayerStats'
import FixtureAnalysis from '../components/FixtureAnalysis'
import WeeklyRecommendations from '../components/WeeklyRecommendations'

export default function Home() {
  const [activeTab, setActiveTab] = useState('team-builder')

  const tabs = [
    { id: 'team-builder', label: 'Team Builder', icon: Users },
    { id: 'player-stats', label: 'Player Stats', icon: TrendingUp },
    { id: 'fixtures', label: 'Fixtures', icon: Calendar },
    { id: 'recommendations', label: 'Recommendations', icon: Target },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-fpl-blue via-purple-900 to-fpl-blue">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Trophy className="h-8 w-8 text-fpl-yellow" />
              <h1 className="text-2xl font-bold text-fpl-blue">FPL Team Picker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">GW 38</span>
              <div className="w-2 h-2 bg-fpl-green rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-r from-fpl-blue to-purple-700 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-fpl-green text-sm font-medium">Total Points</p>
                <p className="text-2xl font-bold">1,847</p>
              </div>
              <Trophy className="h-8 w-8 text-fpl-yellow" />
            </div>
          </div>
          
          <div className="card bg-gradient-to-r from-fpl-green to-emerald-600 text-fpl-blue">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-fpl-blue text-sm font-medium">Rank</p>
                <p className="text-2xl font-bold">#124,567</p>
              </div>
              <TrendingUp className="h-8 w-8 text-fpl-blue" />
            </div>
          </div>
          
          <div className="card bg-gradient-to-r from-fpl-red to-pink-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-fpl-yellow text-sm font-medium">Team Value</p>
                <p className="text-2xl font-bold">£104.2m</p>
              </div>
              <Target className="h-8 w-8 text-fpl-yellow" />
            </div>
          </div>
          
          <div className="card bg-gradient-to-r from-fpl-yellow to-amber-500 text-fpl-blue">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-fpl-blue text-sm font-medium">Chips Left</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <Zap className="h-8 w-8 text-fpl-blue" />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-fpl-green text-fpl-green'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
          
          <div className="p-6">
            {activeTab === 'team-builder' && <TeamBuilder />}
            {activeTab === 'player-stats' && <PlayerStats />}
            {activeTab === 'fixtures' && <FixtureAnalysis />}
            {activeTab === 'recommendations' && <WeeklyRecommendations />}
          </div>
        </div>
      </main>
    </div>
  )
}
