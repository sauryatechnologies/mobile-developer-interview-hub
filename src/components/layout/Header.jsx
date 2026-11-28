
import {
  Search,
  Bell,
  Menu,
} from 'lucide-react'

export default function Header({
  onMenuClick,
}) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-[#0b1120] px-5 sm:px-8">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="mr-3 rounded-lg p-2 text-slate-400 hover:bg-slate-800 lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={22} />
      </button>

      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          type="text"
          placeholder="Search interview questions..."
          className="w-full rounded-xl border border-slate-800 bg-slate-900/70 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500"
        />
      </div>

      {/* Right section */}
      <div className="ml-4 flex items-center gap-4">
        <button
          className="relative rounded-xl p-2.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-500" />
        </button>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
            MD
          </div>

          <div className="hidden xl:block">
            <p className="text-sm font-medium text-white">
              Developer
            </p>

            <p className="text-xs text-slate-500">
              Interview preparation
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
