import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Filter, Search, SlidersHorizontal } from 'lucide-react'
import { platformRegistry } from '../../platforms/platformRegistry'

export default function QuestionExplorerPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') || '')
  const [moduleId, setModuleId] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [topicId, setTopicId] = useState('all')

  const allQuestions = useMemo(() => platformRegistry.flatMap((entry) => entry.questions.map((question) => {
    const topic = entry.module.topics?.find((item) => item.id === question.topicId)
    return { ...question, moduleId: entry.module.id, moduleTitle: entry.module.title, route: entry.route, topicTitle: topic?.title || question.topicId || 'General' }
  })), [])
  const topics = useMemo(() => {
    const selected = moduleId === 'all' ? platformRegistry : platformRegistry.filter((entry) => entry.module.id === moduleId)
    return selected.flatMap((entry) => (entry.module.topics || []).map((topic) => ({ ...topic, moduleTitle: entry.module.title })))
  }, [moduleId])
  const filtered = useMemo(() => allQuestions.filter((item) => {
    const text = `${item.question} ${item.answer || ''} ${item.topicTitle} ${item.moduleTitle}`.toLowerCase()
    return (!query || text.includes(query.toLowerCase()))
      && (moduleId === 'all' || item.moduleId === moduleId)
      && (difficulty === 'all' || item.difficulty === difficulty)
      && (topicId === 'all' || item.topicId === topicId)
  }), [allQuestions, query, moduleId, difficulty, topicId])

  const updateModule = (value) => { setModuleId(value); setTopicId('all') }

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Explore the question bank</p><h1 className="mt-2 text-3xl font-bold text-white">Question Explorer</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Search interview questions across JavaScript, TypeScript, React Native, native iOS, Android, and Flutter from one place.</p></header>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
        <div className="relative"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions, explanations, or topics..." className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3.5 pl-11 pr-4 text-sm text-white outline-none focus:border-indigo-500" /></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="text-xs font-medium text-slate-400"><span className="mb-2 flex items-center gap-2"><Filter size={13} /> Module</span><select value={moduleId} onChange={(event) => updateModule(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"><option value="all">All modules</option>{platformRegistry.map((entry) => <option key={entry.module.id} value={entry.module.id}>{entry.module.title}</option>)}</select></label>
          <label className="text-xs font-medium text-slate-400"><span className="mb-2 flex items-center gap-2"><SlidersHorizontal size={13} /> Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"><option value="all">All difficulties</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
          <label className="text-xs font-medium text-slate-400"><span className="mb-2 flex items-center gap-2"><BookOpen size={13} /> Topic</span><select value={topicId} onChange={(event) => setTopicId(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"><option value="all">All topics</option>{topics.map((topic) => <option key={`${topic.moduleTitle}-${topic.id}`} value={topic.id}>{topic.title}{moduleId === 'all' ? ` · ${topic.moduleTitle}` : ''}</option>)}</select></label>
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-white">{filtered.length} questions found</p><p className="text-xs text-slate-500">Search covers question text, explanations, topics, and module names.</p></div>
      {filtered.length ? <div className="grid gap-3 lg:grid-cols-2">{filtered.map((item) => <article key={`${item.moduleId}:${item.id}`} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-indigo-500/40"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-semibold text-indigo-300">{item.moduleTitle}</span><span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] capitalize text-slate-400">{item.difficulty || 'general'}</span></div><h2 className="mt-3 font-semibold leading-6 text-white">{item.question}</h2><p className="mt-2 text-xs text-slate-500">{item.topicTitle}</p><button onClick={() => navigate(`${item.route}/questions/${item.id}`)} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-indigo-200">Read answer <ArrowUpRight size={14} /></button></article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center"><Search className="mx-auto text-slate-500" size={28} /><h2 className="mt-4 font-semibold text-white">No questions match your filters</h2><p className="mt-2 text-sm text-slate-400">Try a broader search or reset one of the filters.</p><button onClick={() => { setQuery(''); setModuleId('all'); setDifficulty('all'); setTopicId('all') }} className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">Clear filters</button></div>}
    </div>
  )
}
