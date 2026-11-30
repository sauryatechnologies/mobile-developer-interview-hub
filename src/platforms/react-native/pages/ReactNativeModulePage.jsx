import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
  Search,
  Trophy,
} from 'lucide-react'

import { reactNativeModule } from '../data/modules/react-native/module'
import { reactNativeQuestions } from '../data/modules/react-native/questions'
import ProgressBar from '../../../components/common/ProgressBar'
import DifficultyBadge from '../../../components/common/DifficultyBadge'
import CodeBlock from '../../../components/common/CodeBlock'
import ExpandableAnswer from '../../../components/common/ExpandableAnswer'
import useProgress from '../../../features/progress/useProgress'
import useBookmarks from '../../../features/bookmarks/useBookmarks'

export default function ReactNativeModulePage() {
  const navigate = useNavigate()
  const [selectedTopic, setSelectedTopic] = useState(reactNativeModule.topics[0]?.id)
  const [selectedQuestionId, setSelectedQuestionId] = useState(reactNativeQuestions[0]?.id)
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('all')

  const { toggleQuestion, isCompleted, getStats } = useProgress(reactNativeModule.id)
  const { toggleBookmark, isBookmarked } = useBookmarks()

  const selectedQuestion = reactNativeQuestions.find((item) => item.id === selectedQuestionId)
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
    const questions = reactNativeQuestions.filter((question) => question.topicId === topic.id)
    return getStats(questions)
  }

  const selectTopic = (topic) => {
    setSelectedTopic(topic.id)
    const firstQuestion = reactNativeQuestions.find((question) => question.topicId === topic.id)
    if (firstQuestion) setSelectedQuestionId(firstQuestion.id)
    setSearch('')
    setDifficulty('all')
  }

  const goToQuestion = (direction) => {
    const currentIndex = reactNativeQuestions.findIndex((question) => question.id === selectedQuestionId)
    const nextQuestion = reactNativeQuestions[currentIndex + direction]
    if (!nextQuestion) return

    setSelectedQuestionId(nextQuestion.id)
    setSelectedTopic(nextQuestion.topicId)
    setSearch('')
    setDifficulty('all')
  }

  const currentIndex = reactNativeQuestions.findIndex((question) => question.id === selectedQuestionId)

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <button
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
                const active = selectedQuestionId === question.id
                return (
                  <button
                    key={question.id}
                    onClick={() => setSelectedQuestionId(question.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${active ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'}`}
                  >
                    {isCompleted(question.id)
                      ? <CheckCircle2 size={19} className="shrink-0 text-emerald-400" />
                      : <Circle size={19} className="shrink-0 text-slate-600" />}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500">Question {index + 1}</p>
                      <p className="mt-1 text-sm font-medium text-slate-200">{question.question}</p>
                    </div>
                    {isBookmarked(question.id) && <Bookmark size={16} className="shrink-0 text-amber-400" fill="currentColor" />}
                    <ChevronRight size={17} className="shrink-0 text-slate-500" />
                  </button>
                )
              })}
              {filteredQuestions.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-500">No matching questions found.</p>
              )}
            </div>
          </div>

          {selectedQuestion && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">{selectedQuestion.id.toUpperCase()}</span>
                  <DifficultyBadge level={selectedQuestion.difficulty} />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(selectedQuestion.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"
                  >
                    <Bookmark size={15} fill={isBookmarked(selectedQuestion.id) ? 'currentColor' : 'none'} />
                    {isBookmarked(selectedQuestion.id) ? 'Saved' : 'Bookmark'}
                  </button>
                  <button
                    onClick={() => navigate(`/react-native/questions/${selectedQuestion.id}`)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-indigo-500 hover:text-white"
                  >
                    <ExternalLink size={15} /> Open details
                  </button>
                </div>
              </div>

              <h2 className="mt-5 text-xl font-bold leading-8 text-white sm:text-2xl">{selectedQuestion.question}</h2>

              <div className="mt-6">
                <ExpandableAnswer title="Detailed explanation">
                  <div className="whitespace-pre-line">{selectedQuestion.answer.trim()}</div>
                </ExpandableAnswer>
              </div>

              {selectedQuestion.code && (
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold text-indigo-400">Code example</h3>
                  <CodeBlock code={selectedQuestion.code} language="jsx" />
                </div>
              )}

              {selectedQuestion.interviewAnswer && (
                <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                  <h3 className="text-sm font-semibold text-indigo-300">Interview-ready answer</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-300">{selectedQuestion.interviewAnswer}</p>
                </div>
              )}

              {selectedQuestion.reactNativeRelevance && (
                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <h3 className="text-sm font-semibold text-white">React Native relevance</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-400">{selectedQuestion.reactNativeRelevance}</p>
                </div>
              )}

              <button
                onClick={() => toggleQuestion(selectedQuestion.id)}
                className={`mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${isCompleted(selectedQuestion.id) ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-indigo-500 text-white hover:bg-indigo-600'}`}
              >
                <CheckCircle2 size={18} />
                {isCompleted(selectedQuestion.id) ? 'Mark as incomplete' : 'Mark as completed'}
              </button>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-5">
                <button
                  disabled={currentIndex <= 0}
                  onClick={() => goToQuestion(-1)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={17} /> Previous
                </button>
                <span className="text-xs text-slate-500">{currentIndex + 1} / {reactNativeQuestions.length}</span>
                <button
                  disabled={currentIndex === reactNativeQuestions.length - 1}
                  onClick={() => goToQuestion(1)}
                  className="flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-2 text-sm font-medium text-indigo-300 hover:bg-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next question <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
