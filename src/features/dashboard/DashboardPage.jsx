import {
  BookOpen,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Code2,
  Layers3,
  Bookmark,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import ProgressBar from '../../components/common/ProgressBar'
import useDashboardStats from './useDashboardStats'
import { javascriptQuestions } from '../../platforms/react-native/data/modules/javascript/questions'

const statConfig = [
  {
    key: 'totalQuestions',
    title: 'Total Questions',
    subtitle: 'JavaScript fundamentals',
    icon: BookOpen,
    color: 'text-indigo-400',
    background: 'bg-indigo-500/10',
  },
  {
    key: 'completedQuestions',
    title: 'Completed',
    subtitle: 'Questions completed',
    icon: CheckCircle2,
    color: 'text-emerald-400',
    background: 'bg-emerald-500/10',
  },
  {
    key: 'bookmarkedQuestions',
    title: 'Bookmarks',
    subtitle: 'Questions saved for revision',
    icon: Bookmark,
    color: 'text-amber-400',
    background: 'bg-amber-500/10',
  },
  {
    key: 'achievements',
    title: 'Achievements',
    subtitle: 'Milestones unlocked',
    icon: Trophy,
    color: 'text-violet-400',
    background: 'bg-violet-500/10',
  },
]

export default function DashboardPage() {
  const navigate = useNavigate()
  const stats = useDashboardStats()

  const nextQuestion = javascriptQuestions.find((question) => {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem('mobile-interview-hub-progress-v1') || '{}',
      )
      return !saved?.['javascript-fundamentals']?.[question.id]
    } catch {
      return true
    }
  })

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="text-sm font-medium text-indigo-400">YOUR LEARNING SPACE</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome to Interview Hub
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
          Strengthen your fundamentals, master React Native, and prepare confidently for your next interview.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.key}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">{stat.title}</span>
                <div className={`rounded-xl p-2.5 ${stat.background}`}>
                  <Icon size={20} className={stat.color} />
                </div>
              </div>
              <h2 className="mt-5 text-3xl font-bold text-white">
                {stats[stat.key]}
              </h2>
              <p className="mt-2 text-xs text-slate-500">{stat.subtitle}</p>
            </div>
          )
        })}
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
              <Code2 size={14} />
              Release 1
            </div>
            <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
              JavaScript Fundamentals
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Master variables, functions, arrays, objects, closures, promises, and other essential JavaScript concepts frequently asked in React Native interviews.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate('/javascript')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                Continue learning <ArrowRight size={17} />
              </button>
              <button
                onClick={() => navigate('/javascript/practice')}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500"
              >
                Practice quiz
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/40 p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Module progress</span>
              <span className="text-sm font-semibold text-white">
                {stats.progressPercentage}%
              </span>
            </div>
            <div className="mt-4">
              <ProgressBar progress={stats.progressPercentage} height="h-3" />
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {stats.completedQuestions} of {stats.totalQuestions} questions completed
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-5">
              <div className="rounded-xl bg-indigo-500/10 p-3">
                <Layers3 size={20} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {stats.completedTopics} / {stats.totalTopics} topics completed
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Progress is saved in this browser
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Continue learning</h2>
            <p className="mt-1 text-sm text-slate-400">
              Pick up where you left off.
            </p>
          </div>
          <button
            onClick={() => navigate('/javascript')}
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
          >
            View module
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10">
              <Code2 size={24} className="text-yellow-400" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-white">JavaScript Fundamentals</h3>
              <p className="mt-1 text-xs text-slate-500">
                {nextQuestion ? `Next: ${nextQuestion.question}` : 'All questions completed — great work!'}
              </p>
            </div>
            <button
              onClick={() => navigate(nextQuestion ? `/javascript/questions/${nextQuestion.id}` : '/javascript')}
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-indigo-500 hover:text-white"
            >
              {nextQuestion ? 'Resume' : 'Review'}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
