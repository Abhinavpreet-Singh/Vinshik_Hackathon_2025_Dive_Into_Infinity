import React from 'react'
import KPICard from '../ui/KPICard'
import { KPICards } from '../../data/dashboardData'

const Dashboard = () => {
  return (
    <div className="p-6">
      {/* Welcome Message */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Welcome back, Julie 👋
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          Here's what you need to focus on today
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {KPICards.map((card, index) => (
          <KPICard
            key={index}
            title={card.title}
            value={card.value}
            trend={card.trend}
            trendUp={card.trendUp}
            data={card.data}
            color={card.color}
          />
        ))}
      </div>
    </div>
  )
}

export default Dashboard
