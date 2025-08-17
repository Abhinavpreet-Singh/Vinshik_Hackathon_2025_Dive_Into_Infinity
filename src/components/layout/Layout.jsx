import React, { useState } from 'react'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-1">
      <div className="h-screen bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="flex h-full">
          <div className={`transition-all duration-300 ease-in-out ${
            isCollapsed ? 'w-20' : 'w-64'
          }`}>
            <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
          </div>
          <div className="flex-1 overflow-x-auto transition-all duration-300">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Layout
