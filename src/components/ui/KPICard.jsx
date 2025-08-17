import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const KPICard = ({ title, value, trend, trendUp, data, color }) => {
  const getColorValue = (colorName) => {
    switch (colorName) {
      case 'blue': return '#3B82F6'
      case 'orange': return '#F97316'
      case 'green': return '#10B981'
      case 'purple': return '#8B5CF6'
      default: return '#3B82F6'
    }
  }

  // Chart data pattern: Bar 2 tallest, Bar 5 second tallest, Bar 6 medium-tall, Bar 1 medium, Bar 4 short, Bar 3 shortest
  const chartValues = [8, 12, 7, 8, 12, 8, 10]

  const chartData = {
    labels: ['', '', '', '', '', '',''],
    datasets: [
      {
        data: chartValues,
        backgroundColor: getColorValue(color),
        borderRadius: 2,
        borderSkipped: false,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    scales: {
      x: {
        display: false,
        grid: {
          display: false,
        },
      },
      y: {
        display: false,
        grid: {
          display: false,
        },
      },
    },
    elements: {
      bar: {
        barThickness: 0.2,
        maxBarThickness: 0.2,
      },
    },
    layout: {
      padding: {
        left: 1,
        right: 1,
        top: 0, 
        bottom: 0,
      },
    },
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-700 mb-1">{title}</h3>
      
      {/* Trend Indicator - Below Title */}
      <div className="flex items-center space-x-2 mb-3">
        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
          trendUp ? 'bg-green-100' : 'bg-red-100'
        }`}>
          {trendUp ? (
            <TrendingUp className="w-2.5 h-2.5 text-green-600" />
          ) : (
            <TrendingDown className="w-2.5 h-2.5 text-red-500" />
          )}
        </div>
        <span className="text-xs font-medium text-gray-600">{trend}</span>
      </div>
      
      {/* Main Value and Chart Row */}
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
          {value}
        </div>
        
        {/* Mini Chart */}
        <div className="w-8 h-10">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  )
}

export default KPICard
