
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Sidebar from './Sidebar'
import Header from './Header'

export default function AppLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false)

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-200">
      <Sidebar
        activePath={location.pathname}
        onNavigate={navigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() =>
            setMobileMenuOpen(!mobileMenuOpen)
          }
        />

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-800 bg-[#0d1424] p-4 lg:hidden">
            <button
              onClick={() => {
                navigate('/')
                setMobileMenuOpen(false)
              }}
              className="block w-full rounded-lg px-4 py-3 text-left text-sm text-slate-300 hover:bg-slate-800"
            >
              Dashboard
            </button>

            <button
              onClick={() => {
                navigate('/javascript')
                setMobileMenuOpen(false)
              }}
              className="block w-full rounded-lg px-4 py-3 text-left text-sm text-slate-300 hover:bg-slate-800"
            >
              JavaScript Fundamentals
            </button>
          </div>
        )}

        <main className="flex-1 p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
