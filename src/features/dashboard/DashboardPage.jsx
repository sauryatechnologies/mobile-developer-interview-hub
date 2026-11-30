import { useMemo, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Code2,
  Layers3,
  Bookmark,
  Filter,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import ProgressBar from '../../components/common/ProgressBar'
import useDashboardStats from './useDashboardStats'
import {
  ALL_MODULES_ID,
  dashboardModules,
} from './dashboardStats'

const statConfig = [
  {
    key: 'totalQuestions',
    title: 'Total Questions',
    subtitle: 'Questions in selected view',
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
    subtitle: 'Saved questions in selected view',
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

function readProgress() {
  try {
    return JSON.parse(window.localStorage.getItem('mobile-interview-hub-progress-v1') || '{}')
  } catch {
    return {}
  }
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [selectedModuleId, setSelectedModuleId] = useState(ALL_MODULES_ID)
  const stats = useDashboardStats(selectedModuleId)

  const visibleModules = useMemo(
    () => selectedModuleId === ALL_MODULES_ID
      ? dashboardModules
      : dashboardModules.filter((entry) => entry.module.id === selectedModuleId),
    [selectedModuleId],
  )

  const nextLearningItem = useMemo(() => {
    const progress = readProgress()

    for (const entry of visibleModules) {
      const nextQuestion = entry.questions.find(
        (question) => !progress?.[entry.module.id]?.[question.id],
      )

      if (nextQuestion) {
        return {
          ...entry,
          question: nextQuestion,
        }
      }
    }

    return null
  }, [visibleModules, stats.completedQuestions])

  const isAllModules = selectedModuleId === ALL_MODULES_ID

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-400">YOUR LEARNING SPACE</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Welcome to Interview Hub
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Strengthen your fundamentals, master React Native, and prepare confidently for your next interview.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <label htmlFor="dashboard-module-filter" className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
            <Filter size={14} /> Dashboard view
          </label>
          <select
            id="dashboard-module-filter"
            value={selectedModuleId}
            onChange={(event) => setSelectedModuleId(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value={ALL_MODULES_ID}>All learning modules</option>
            {dashboardModules.map(({ module }) => (
              <option key={module.id} value={module.id}>{module.title}</option>
            ))}
          </select>
        </div>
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
              <h2 className="mt-5 text-3xl font-bold text-white">{stats[stat.key]}</h2>
              <p className="mt-2 text-xs text-slate-500">{stat.subtitle}</p>
            </div>
          )
        })}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-400">Learning overview</p>
            <h2 className="mt-2 text-xl font-bold text-white">{stats.selectedModuleTitle}</h2>
            <p className="mt-1 text-sm text-slate-400">
              {stats.completedQuestions} of {stats.totalQuestions} questions completed across {stats.totalTopics} topics.
            </p>
          </div>
          <p className="text-2xl font-bold text-white">{stats.progressPercentage}%</p>
        </div>
        <div className="mt-5">
          <ProgressBar progress={stats.progressPercentage} height="h-3" />
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
          <span>{stats.completedTopics} / {stats.totalTopics} topics completed</span>
          <span>{stats.totalQuestions - stats.completedQuestions} questions remaining</span>
          <span>Progress is saved in this browser</span>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-white">
            {isAllModules ? 'Your learning modules' : 'Selected learning module'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Choose a module to continue learning or practice your knowledge.
          </p>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {visibleModules.map(({ module, questions, route }) => {
            const moduleStats = stats.moduleStats.find((item) => item.moduleId === module.id)
            const isJavaScript = module.id === 'javascript-fundamentals'

            return (
              <article
                key={module.id}
                className={`rounded-3xl border ${isJavaScript ? 'border-indigo-500/20 bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900' : 'border-cyan-500/20 bg-gradient-to-br from-cyan-950/50 via-slate-900 to-slate-900'} p-6 sm:p-7`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${isJavaScript ? 'border-indigo-400/20 bg-indigo-500/10 text-indigo-300' : 'border-cyan-400/20 bg-cyan-500/10 text-cyan-300'}`}>
                    <Code2 size={14} /> Release {isJavaScript ? '1' : '2'}
                  </span>
                  <span className="text-xs text-slate-400">{questions.length} questions · {module.topics.length} topics</span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">{module.title}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{module.description}</p>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Module progress</span>
                    <span className="font-semibold text-white">{moduleStats?.progressPercentage ?? 0}%</span>
                  </div>
                  <ProgressBar progress={moduleStats?.progressPercentage ?? 0} height="h-2" />
                  <p className="mt-2 text-xs text-slate-500">
                    {moduleStats?.completedQuestions ?? 0} of {questions.length} questions completed
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate(route)}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${isJavaScript ? 'bg-indigo-500 hover:bg-indigo-400' : 'bg-cyan-600 hover:bg-cyan-500'}`}
                  >
                    Continue learning <ArrowRight size={17} />
                  </button>
                  <button
                    onClick={() => navigate(`${route}/practice`)}
                    className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500"
                  >
                    Practice quiz
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-500/10 p-3">
            <Layers3 size={20} className="text-indigo-400" />
          </div>
          <div>
            <h2 className="font-semibold text-white">Continue where you left off</h2>
            <p className="mt-1 text-xs text-slate-400">Your next incomplete question based on the selected dashboard view.</p>
          </div>
        </div>

        {nextLearningItem ? (
          <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-950/40 p-4 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
              <BookOpen size={22} className="text-indigo-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-indigo-300">{nextLearningItem.module.title}</p>
              <h3 className="mt-1 font-medium text-white">{nextLearningItem.question.question}</h3>
            </div>
            <button
              onClick={() => navigate(`${nextLearningItem.route}/questions/${nextLearningItem.question.id}`)}
              className="shrink-0 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-indigo-500 hover:text-white"
            >
              Resume <ArrowRight size={15} className="ml-1 inline" />
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm text-emerald-300">
            All questions in this dashboard view are completed. Great work! You can revisit any module to revise.
          </div>
        )}
      </section>
    </div>
  )
}
