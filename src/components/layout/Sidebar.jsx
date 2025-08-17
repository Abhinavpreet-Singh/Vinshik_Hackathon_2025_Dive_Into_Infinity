import React from 'react'
import { 
  Home, 
  Calendar, 
  MapPin, 
  Users, 
  Briefcase, 
  CheckCircle, 
  List,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { navigationItems } from '../../data/dashboardData'

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const iconMap = {
    Home,
    Calendar,
    MapPin,
    Users,
    Briefcase,
    CheckCircle,
    List
  }

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div className="h-full flex flex-col relative">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-center">
          <h1 className="text-5xl font-bold font-poppins">
            {isCollapsed ? (
              <div className="flex justify-center w-full">
                <span style={{ color: '#088597' }}>V</span>
                <span className="text-black">S</span>
              </div>
            ) : (
              <>
                <span style={{ color: '#088597' }}>Vin</span>
                <span className="text-black">Shik</span>
              </>
            )}
          </h1>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="px-3 py-4 flex-1">
        {navigationItems.map((item, index) => {
          const IconComponent = iconMap[item.icon]
          return (
            <div
              key={index}
              className={`flex items-center space-x-3 px-3 py-2.5 mb-1.5 rounded-lg cursor-pointer transition-colors relative ${
                item.active
                  ? 'bg-white rounded-lg'
                  : 'text-gray-600'
              } ${isCollapsed ? 'justify-center' : ''}`}
              style={item.active ? { border: '1px solid #088597' } : {}}
            >
              {item.active && (
                <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg" style={{ backgroundColor: '#088597' }}></div>
              )}
              <IconComponent className={`w-5 h-5 flex-shrink-0 ${
                item.active ? 'text-gray-500' : 'text-gray-500'
              }`} style={{ color: item.active ? '#088597' : undefined }} />
              {!isCollapsed && (
                <span className={`text-sm font-medium ${
                  item.active ? 'font-semibold' : ''
                }`} style={{ color: item.active ? '#088597' : undefined }}>{item.label}</span>
              )}
            </div>
          )
        })}
      </nav>

      {/* Bottom Right Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute bottom-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg transition-all duration-200 flex items-center justify-center"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        )}
      </button>
    </div>
  )
}

export default Sidebar
