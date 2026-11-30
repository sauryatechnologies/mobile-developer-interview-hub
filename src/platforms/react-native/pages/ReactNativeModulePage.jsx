import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Search,
  Trophy,
} from 'lucide-react'

import { reactNativeModule } from '../data/modules/react-native/module'
import { reactNativeQuestions } from '../data/modules/react-native/questions'
import ProgressBar from '../../../components/common/ProgressBar'
import QuestionAccordion from '../../../components/common/QuestionAccordion'
import useProgress from '../../../features/progress/useProgress'
import useBookmarks from '../../../features/bookmarks/useBookmarks'

export default function ReactNativeModulePage() {
  const navigate = useNavigate()
  const [selectedTopic, setSelectedTopic] = useState(reactNativeModule.topics[0]?.id)
  const [expandedQuestionId, setExpandedQuestionId] = useState(reactNativeQuestions[0]?.id ?? null)
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('all')

  const { toggleQuestion, isCompleted, getStats } = useProgress(reactNativeModule.id)
  const { toggleBookmark, isBookmarked } = useBookmarks()

  const selectedTopicData = reactNativeModule.topics.find((item) => item.id === selectedTopic)

  const filteredQuestions = useMemo(() => {
    const term = search.toLowerCase().trim()

    return reactNativeQuestions.filter((question) => (
      question.topicId === selectedTopic &&
      (!term || question.question.toLowerCase().includes(term) || question.answer.toLowerCase().includes(term)) &&
      (difficulty === 'all' || question.difficulty === difficulty)
    ))
  }, [selectedTopic, search, difficulty])

  const moduleStats = getStats(reactNativeQuestions)

  const topicStats = (topic) => {
    const topicQuestions = reactNativeQuestions.filter((question) => question.topicId === topic.id)
    return getStats(topicQuestions)
  }

  const selectTopic = (topic) => {
    setSelectedTopic(topic.id)
    const firstQuestion = reactNativeQuestions.find((question) => question.topicId === topic.id)
    setExpandedQuestionId(firstQuestion?.id ?? null)
    setSearch('')
    setDifficulty('all')
  }

  const goToQuestion = (direction) => {
    const currentIndex = reactNativeQuestions.findIndex((question) => question.id === expandedQuestionId)
    if (currentIndex < 0) return

    const nextQuestion = reactNativeQuestions[currentIndex + direction]
    if (!nextQuestion) return

    setExpandedQuestionId(nextQuestion.id)
    setSelectedTopic(nextQuestion.topicId)
    setSearch('')
    setDifficulty('all')
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-4 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ChevronLeft size={16} /> Dashboard
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-indigo-400">REACT NATIVE</p>
            <h1 className="mt-2 text-3xl font-bold text-white">{reactNativeModule.title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{reactNativeModule.description}</p>
          </div>
          {moduleStats.isCompleted && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              <Trophy size={18} /> Module completed
            </div>
          )}
        </div>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">Your learning progress</p>
            <h2 className="mt-2 text-2xl font-bold text-white">{moduleStats.percentage}%</h2>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-white">{moduleStats.completed} / {moduleStats.total}</p>
            <p className="mt-1 text-xs text-slate-500">Questions completed</p>
          </div>
        </div>
        <div className="mt-4">
          <ProgressBar progress={moduleStats.percentage} height="h-2.5" />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Learning topics</h2>
            <span className="text-xs text-slate-500">{reactNativeModule.topics.length} topics</span>
          </div>

          {reactNativeModule.topics.map((topic, index) => {
            const stats = topicStats(topic)
            const active = selectedTopic === topic.id

            return (
              <button
                type="button"
                key={topic.id}
                onClick={() => selectTopic(topic)}
                className={`w-full rounded-xl border p-3 text-left transition ${active ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'}`}
              >
                <div className="flex items-start gap-3">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${active ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-white">{topic.title}</p>
                      {stats.isCompleted && <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{stats.completed}/{stats.total} completed</p>
                    <div className="mt-3"><ProgressBar progress={stats.percentage} height="h-1" /></div>
                  </div>
                </div>
              </button>
            )
          })}
        </aside>

        <section className="min-w-0 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search questions or answers..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-10 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="all">All difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button
              type="button"
              onClick={() => navigate('/react-native/practice')}
              className="rounded-xl bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-300 hover:bg-indigo-500/20"
            >
              Start quiz
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-white">{selectedTopicData?.title}</h2>
                <p className="mt-1 text-xs text-slate-500">{selectedTopicData?.description}</p>
              </div>
              <BookOpen size={20} className="text-indigo-400" />
            </div>

            <div className="space-y-2">
              {filteredQuestions.map((question, index) => {
                const globalIndex = reactNativeQuestions.findIndex((item) => item.id === question.id)
                const expanded = expandedQuestionId === question.id

                return (
                  <QuestionAccordion
                    key={question.id}
                    question={question}
                    index={index}
                    position={globalIndex + 1}
                    total={reactNativeQuestions.length}
                    isExpanded={expanded}
                    isCompleted={isCompleted(question.id)}
                    isBookmarked={isBookmarked(question.id)}
                    onToggle={() => setExpandedQuestionId(expanded ? null : question.id)}
                    onBookmark={() => toggleBookmark(question.id)}
                    onComplete={() => toggleQuestion(question.id)}
                    onOpenDetails={() => navigate(`/react-native/questions/${question.id}`)}
                    onPrevious={() => goToQuestion(-1)}
                    onNext={() => goToQuestion(1)}
                    canGoPrevious={globalIndex > 0}
                    canGoNext={globalIndex < reactNativeQuestions.length - 1}
                  />
                )
              })}

              {filteredQuestions.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-500">No matching questions found.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
