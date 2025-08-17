import React from 'react'
import { Mail, Settings, Bell } from 'lucide-react'
import profileImage from '../../assets/image.png'

const Header = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex justify-end items-center">
        {/* Top Right Icons */}
        <div className="flex items-center space-x-4">
          {/* Message Notification */}
          <div className="relative">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Mail className="w-5 h-5" />
            </button>
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#088597' }}></div>
          </div>
          
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          
          {/* Profile Picture */}
          <div className="w-10 h-10 rounded-full overflow-hidden" style={{ border: '2px solid #088597' }}>
            <img 
              src={profileImage} 
              alt="Julie" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
