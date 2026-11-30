
import { useMemo, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Layers3,
  Bookmark,
  Filter,
  Target,
  GraduationCap,
  CircleDashed,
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
    subtitle: 'Available questions',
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
    key: 'remainingQuestions',
    title: 'Remaining',
    subtitle: 'Questions to complete',
    icon: Target,
    color: 'text-cyan-400',
    background: 'bg-cyan-500/10',
  },
  {
    key: 'bookmarkedQuestions',
    title: 'Bookmarks',
    subtitle: 'Saved questions',
    icon: Bookmark,
    color: 'text-amber-400',
    background: 'bg-amber-500/10',
  },
]

function readProgress() {
  try {
    return JSON.parse(
      window.localStorage.getItem(
        'mobile-interview-hub-progress-v1',
      ) || '{}',
    )
  } catch {
    return {}
  }
}

export default function DashboardPage() {
  const navigate = useNavigate()

  const [selectedModuleId, setSelectedModuleId] = useState(
    ALL_MODULES_ID,
  )

  const stats = useDashboardStats(selectedModuleId)

  const visibleModules = useMemo(
    () => selectedModuleId === ALL_MODULES_ID
      ? dashboardModules
      : dashboardModules.filter(
        (entry) => entry.module.id === selectedModuleId,
      ),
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
    <div className="mx-auto max-w-7xl space-y-8 pb-10">

      {/* Header */}
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
            Your learning space
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Learning Dashboard
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Track your progress, strengthen your technical knowledge,
            and prepare confidently for your next mobile development interview.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <label
            htmlFor="dashboard-module-filter"
            className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400"
          >
            <Filter size={14} />
            Dashboard view
          </label>

          <select
            id="dashboard-module-filter"
            value={selectedModuleId}
            onChange={(event) => setSelectedModuleId(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value={ALL_MODULES_ID}>
              All learning modules
            </option>

            {dashboardModules.map(({ module }) => (
              <option key={module.id} value={module.id}>
                {module.title}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Interview preparation shortcuts */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: 'Interview Simulator', description: 'Practice randomized interview questions.', path: '/interview', action: 'Start practicing', icon: '🎙️' },
          { title: 'Revision Center', description: 'Revisit questions that need more work.', path: '/revision', action: 'Review weak areas', icon: '🔁' },
          { title: 'Bookmarks', description: 'Return to your saved interview questions.', path: '/bookmarks', action: 'View saved questions', icon: '🔖' },
          { title: 'Study Plan', description: 'Set daily goals and track consistency.', path: '/study-plan', action: 'View analytics', icon: '📅' },
        ].map((item) => (
          <button key={item.path} onClick={() => navigate(item.path)} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-left transition hover:border-indigo-500/50 hover:bg-slate-900">
            <span className="text-2xl" aria-hidden="true">{item.icon}</span>
            <h2 className="mt-3 font-semibold text-white">{item.title}</h2>
            <p className="mt-1 min-h-10 text-xs leading-5 text-slate-400">{item.description}</p>
            <span className="mt-4 inline-block text-xs font-semibold text-indigo-300">{item.action} →</span>
          </button>
        ))}
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon

          return (
            <article
              key={stat.key}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">
                  {stat.title}
                </span>

                <div className={`rounded-xl p-2.5 ${stat.background}`}>
                  <Icon size={20} className={stat.color} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold tabular-nums text-white">
                {stats[stat.key]}
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                {stat.subtitle}
              </p>
            </article>
          )
        })}
      </section>

      {/* Learning overview */}
      <section className="overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-500/15 p-3">
                <GraduationCap
                  size={24}
                  className="text-indigo-400"
                />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Learning overview
                </p>

                <h2 className="mt-1 text-xl font-bold text-white">
                  {stats.selectedModuleTitle}
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              You have completed {stats.completedQuestions} out of{' '}
              {stats.totalQuestions} questions across{' '}
              {stats.totalTopics} topics.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={15}
                  className="text-emerald-400"
                />
                {stats.completedTopics} topics completed
              </span>

              <span className="flex items-center gap-2">
                <CircleDashed
                  size={15}
                  className="text-cyan-400"
                />
                {stats.remainingQuestions} questions remaining
              </span>

              <span className="flex items-center gap-2">
                <Trophy
                  size={15}
                  className="text-amber-400"
                />
                {stats.achievements} achievements unlocked
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-950/30 p-6 sm:min-w-48">
            <span className="text-4xl font-bold tabular-nums text-white">
              {stats.progressPercentage}%
            </span>

            <span className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              Overall progress
            </span>

            <div className="mt-5 w-full">
              <ProgressBar
                progress={stats.progressPercentage}
                height="h-2.5"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Module performance */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">
              Module performance
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Monitor your progress across learning modules.
            </p>
          </div>

          <span className="text-xs text-slate-500">
            {stats.totalModules} learning modules
          </span>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {visibleModules.map(({ module, questions, route }) => {
            const moduleStats = stats.moduleStats.find(
              (item) => item.moduleId === module.id,
            )

            return (
              <article
                key={module.id}
                className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-indigo-500/40 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
                    <BookOpen size={14} />
                    {module.platform || 'Learning module'}
                  </span>

                  <span className="text-xs text-slate-400">
                    {questions.length} questions
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  {module.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                  {module.description}
                </p>

                <div className="mt-7">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Module progress
                    </span>

                    <span className="font-semibold text-white">
                      {moduleStats?.progressPercentage ?? 0}%
                    </span>
                  </div>

                  <ProgressBar
                    progress={moduleStats?.progressPercentage ?? 0}
                    height="h-2.5"
                  />

                  <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {moduleStats?.completedQuestions ?? 0} completed
                    </span>

                    <span>
                      {moduleStats?.remainingQuestions ?? questions.length} remaining
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate(route)}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                  >
                    Continue learning
                    <ArrowRight size={17} />
                  </button>

                  <button
                    onClick={() => navigate(`${route}/practice`)}
                    className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500 hover:text-white"
                  >
                    Practice quiz
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Topic analytics */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-500/10 p-3">
            <Layers3 size={21} className="text-cyan-400" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Topic-wise progress
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Track completed questions within each topic.
            </p>
          </div>
        </div>

        {stats.topicStats.length > 0 ? (
          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
            {stats.topicStats.map((topic) => (
              <div
                key={`${topic.moduleId}-${topic.topicId}`}
                className="min-w-0"
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-white">
                      {topic.topicTitle}
                    </h3>

                    {isAllModules && (
                      <p className="mt-1 text-xs text-slate-500">
                        {topic.moduleTitle}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 text-sm font-semibold text-indigo-300">
                    {topic.progressPercentage}%
                  </span>
                </div>

                <ProgressBar
                  progress={topic.progressPercentage}
                  height="h-2"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>
                    {topic.completedQuestions} of {topic.totalQuestions} completed
                  </span>

                  <span>
                    {topic.remainingQuestions} remaining
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            No topic information is available for this module.
          </p>
        )}
      </section>

      {/* Continue learning */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-500/10 p-3">
            <Target size={21} className="text-indigo-400" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Continue where you left off
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Your next incomplete question in the selected dashboard view.
            </p>
          </div>
        </div>

        {nextLearningItem ? (
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/50 p-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
              <BookOpen
                size={22}
                className="text-indigo-400"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-indigo-300">
                {nextLearningItem.module.title}
              </p>

              <h3 className="mt-1 font-semibold text-white">
                {nextLearningItem.question.question}
              </h3>
            </div>

            <button
              onClick={() => navigate(
                `${nextLearningItem.route}/questions/${nextLearningItem.question.id}`,
              )}
              className="shrink-0 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500 hover:text-white"
            >
              Resume learning
              <ArrowRight size={15} className="ml-2 inline" />
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 text-sm text-emerald-300">
            All questions in this dashboard view are completed. Great work!
            You can revisit any module to revise.
          </div>
        )}
      </section>

      {/* Learning data note */}
      <p className="text-center text-xs text-slate-500">
        Your learning progress and bookmarks are saved in this browser.
      </p>

    </div>
  )
}
