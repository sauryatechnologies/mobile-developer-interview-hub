
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Sidebar from './Sidebar'
import Header from './Header'
import {
  navigationSections,
  settingsNavigationItem,
} from './navigation'

export default function AppLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActivePath = (path) => (
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path ||
        location.pathname.startsWith(`${path}/`)
  )

  const handleNavigation = (path) => {
    navigate(path)
    setMobileMenuOpen(false)
  }

  const SettingsIcon = settingsNavigationItem.icon

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-200">

      <Sidebar
        activePath={location.pathname}
        onNavigate={navigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() => setMobileMenuOpen((previous) => !previous)}
        />

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-800 bg-[#0d1424] p-4 lg:hidden">
            <nav className="space-y-6">

              {navigationSections.map((section) => (
                <div key={section.title}>
                  <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {section.title}
                  </p>

                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon
                      const isActive = isActivePath(item.path)

                      return (
                        <button
                          key={item.path}
                          onClick={() => handleNavigation(item.path)}
                          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                            isActive
                              ? 'bg-indigo-500/15 text-indigo-300'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <Icon size={18} />

                          <span className="flex-1">
                            {item.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}

              {/* Settings */}
              <div className="border-t border-slate-800 pt-4">
                <button
                  onClick={() => handleNavigation(settingsNavigationItem.path)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    isActivePath(settingsNavigationItem.path)
                      ? 'bg-indigo-500/15 text-indigo-300'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <SettingsIcon size={18} />
                  {settingsNavigationItem.label}
                </button>
              </div>

            </nav>
          </div>
        )}

        <main className="flex-1 p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
