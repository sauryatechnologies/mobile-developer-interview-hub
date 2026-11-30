
import {
  Brain,
  ChevronRight,
} from 'lucide-react'

import {
  navigationSections,
  settingsNavigationItem,
} from './navigation'

export default function Sidebar({ activePath, onNavigate }) {
  const isActivePath = (path) => (
    path === '/'
      ? activePath === '/'
      : activePath === path || activePath.startsWith(`${path}/`)
  )

  const SettingsIcon = settingsNavigationItem.icon

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0d1424] lg:flex lg:flex-col">

      {/* Logo and Author */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
          <Brain size={22} className="text-white" />
        </div>

        <div>
          <h1 className="text-sm font-bold text-white">
            Mobile Developer Hub
          </h1>

          <p className="text-xs text-slate-400">
            By Saurabh Chaudhari
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
        {navigationSections.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = isActivePath(item.path)

                return (
                  <button
                    key={item.path}
                    onClick={() => onNavigate(item.path)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      isActive
                        ? 'bg-indigo-500/15 text-indigo-300'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <Icon size={18} />

                    <span className="flex-1 text-left">
                      {item.label}
                    </span>

                    {isActive && (
                      <ChevronRight size={16} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="shrink-0 border-t border-slate-800 p-4">
        <button
          onClick={() => onNavigate(settingsNavigationItem.path)}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
            isActivePath(settingsNavigationItem.path)
              ? 'bg-indigo-500/15 text-indigo-300'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <SettingsIcon size={18} />
          {settingsNavigationItem.label}
        </button>

        {/* Learning Motivation */}
        <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4">
          <p className="text-sm font-semibold text-white">
            Keep learning!
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            Consistency is the key to mastering interviews.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-5 border-t border-slate-800 pt-4 text-center">
          <p className="text-[10px] leading-5 text-slate-500">
            © 2026 Saurabh Chaudhari.
            <br />
            All rights reserved.
          </p>
        </div>
      </div>
    </aside>
  )
}
