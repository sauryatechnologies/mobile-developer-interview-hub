
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Rocket,
  ArrowLeft,
  Construction,
  Sparkles,
} from 'lucide-react'

const pageTitles = {
  '/react': 'React Fundamentals',
  '/react-native': 'React Native',
  '/settings': 'Settings',
  '/typescript': 'TypeScript',
  '/nodejs': 'Node.js',
}

export default function ComingSoonPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const pageTitle =
    pageTitles[location.pathname] || 'New Learning Module'

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl text-center">

        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-3xl border border-indigo-500/20 bg-indigo-500/10">
          <Rocket size={52} className="text-indigo-400" />

          <div className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-violet-500">
            <Sparkles size={18} className="text-white" />
          </div>
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-400">
          <Construction size={14} />
          UNDER DEVELOPMENT
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Something Awesome
          <span className="mt-2 block bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Is Coming Soon!
          </span>
        </h1>

        <p className="mt-5 text-lg font-semibold text-slate-300">
          {pageTitle}
        </p>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
          We're working hard to bring you quality learning content,
          practical coding examples, and interview preparation
          materials. This section will be available soon!
        </p>

        <button
          onClick={() => navigate('/')}
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:shadow-indigo-500/30"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <p className="mt-10 text-xs text-slate-600">
          Made with passion by Saurabh Chaudhari
        </p>

      </div>
    </div>
  )
}
