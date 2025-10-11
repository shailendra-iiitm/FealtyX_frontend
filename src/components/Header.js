'use client'

import { useRouter } from 'next/navigation'
import useStore from '@/store/useStore'

export default function Header() {
  const router = useRouter()
  const { currentUser, logout } = useStore()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="glass-card border-0 shadow-xl sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0 transform transition-transform hover:scale-110 hover:rotate-6">
                <svg className="w-7 h-7 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1.75rem', height: '1.75rem' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text tracking-tight">
                  FealtyX
                </h1>
                <p className="text-xs text-gray-600 hidden sm:block font-medium">Bug & Task Management</p>
              </div>
            </div>
            
            <span className="ml-4 px-4 py-2 bg-gradient-to-r from-purple-100 via-blue-100 to-indigo-100 text-transparent bg-clip-text font-bold text-sm rounded-xl border-2 border-purple-200 capitalize shadow-sm">
              <span className="gradient-text">{currentUser?.role}</span>
            </span>
          </div>

          {/* User Info and Actions */}
          <div className="flex items-center space-x-6">
            {/* User Info */}
            <div className="text-right hidden md:block mr-2">
              <p className="text-base font-bold text-gray-900">{currentUser?.name}</p>
              <p className="text-sm text-gray-600">{currentUser?.email}</p>
            </div>
            
            {/* Avatar */}
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg ring-4 ring-purple-100 transform transition-transform hover:scale-110">
                {currentUser?.avatar}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-md animate-pulse"></div>
            </div>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-6 py-3 text-base font-bold text-gray-700 hover:text-white bg-white hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-600 rounded-xl transition-all duration-300 border-2 border-gray-300 hover:border-transparent shadow-md hover:shadow-xl flex items-center space-x-2"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '1rem', height: '1rem' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
