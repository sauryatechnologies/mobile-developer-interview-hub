import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, BookOpen, CheckCircle2, Search } from 'lucide-react'
import { platformRegistry } from '../../platforms/platformRegistry'
import { readReviewQueue, removeFromReviewQueue } from '../activity/activity'

export default function RevisionPage() {
  const navigate = useNavigate()
  const [queue, setQueue] = useState(readReviewQueue)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const refreshQueue = () => setQueue(readReviewQueue())
    window.addEventListener('learning-data-updated', refreshQueue)
    window.addEventListener('storage', refreshQueue)
    return () => {
      window.removeEventListener('learning-data-updated', refreshQueue)
      window.removeEventListener('storage', refreshQueue)
    }
  }, [])
  const questions = useMemo(() => {
    const lookup = new Map()
    platformRegistry.forEach((entry) => entry.questions.forEach((question) => {
      lookup.set(`${entry.module.id}:${question.id}`, { ...question, moduleId: entry.module.id, moduleTitle: entry.module.title, route: entry.route })
    }))
    return queue.map((item) => lookup.get(`${item.moduleId}:${item.questionId}`) || item)
      .filter((item) => `${item.question} ${item.moduleTitle || ''}`.toLowerCase().includes(search.toLowerCase()))
  }, [queue, search])

  const remove = (item) => {
    removeFromReviewQueue(item.moduleId, item.id || item.questionId)
    setQueue(readReviewQueue())
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-amber-300">Strengthen weak areas</p><h1 className="mt-2 text-3xl font-bold text-white">Revision Center</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Questions you marked as needing revision during interview practice are collected here. Revisit them, then remove them from the queue when you're ready.</p></header>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><p className="text-xs text-slate-500">Questions to revise</p><p className="mt-2 text-3xl font-bold text-white">{queue.length}</p></div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><p className="text-xs text-slate-500">Visible results</p><p className="mt-2 text-3xl font-bold text-white">{questions.length}</p></div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><p className="text-xs text-slate-500">Learning modules</p><p className="mt-2 text-3xl font-bold text-white">{new Set(queue.map((item) => item.moduleId)).size}</p></div>
      </div>
      <div className="relative"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search revision questions..." className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500" /></div>
      {questions.length ? <div className="space-y-3">{questions.map((item) => <article key={`${item.moduleId}:${item.id || item.questionId}`} className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:flex-row sm:items-center"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10"><BookOpen className="text-amber-300" size={19} /></div><div className="min-w-0 flex-1"><p className="text-xs font-medium text-indigo-300">{item.moduleTitle || 'Learning module'}</p><h2 className="mt-1 font-semibold leading-6 text-white">{item.question}</h2><p className="mt-2 text-xs text-slate-500">Added {item.addedAt ? new Date(item.addedAt).toLocaleDateString() : 'to your revision list'}</p></div><div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => navigate(`${item.route}/questions/${item.id || item.questionId}`)} className="inline-flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/20">Review <ArrowUpRight size={14} /></button><button onClick={() => remove(item)} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300"><CheckCircle2 size={14} /> Done</button></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-10 text-center"><CheckCircle2 className="mx-auto text-emerald-400" size={32} /><h2 className="mt-4 font-semibold text-white">{queue.length ? 'No matching questions' : 'Your revision queue is clear'}</h2><p className="mt-2 text-sm text-slate-400">{queue.length ? 'Try another search term.' : 'When you mark an interview question as needing revision, it will appear here.'}</p></div>}
    </div>
  )
}
