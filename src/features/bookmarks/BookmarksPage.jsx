import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Bookmark, Search, Trash2 } from 'lucide-react'
import { platformRegistry } from '../../platforms/platformRegistry'
import useBookmarks from './useBookmarks'

export default function BookmarksPage() {
  const navigate = useNavigate()
  const { bookmarks, toggleBookmark } = useBookmarks()
  const [search, setSearch] = useState('')
  const saved = useMemo(() => {
    const lookup = []
    platformRegistry.forEach((entry) => entry.questions.forEach((question) => {
      if (bookmarks.includes(question.id)) lookup.push({ ...question, moduleTitle: entry.module.title, route: entry.route })
    }))
    return lookup.filter((item) => `${item.question} ${item.moduleTitle}`.toLowerCase().includes(search.toLowerCase()))
  }, [bookmarks, search])

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-amber-300">Your saved questions</p><h1 className="mt-2 text-3xl font-bold text-white">Bookmarks</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Keep important questions close and revisit them whenever you need a quick refresher.</p></header>
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-400">{saved.length} saved question{saved.length === 1 ? '' : 's'}</p><div className="relative w-full sm:w-80"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bookmarks..." className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500" /></div></div>
      {saved.length ? <div className="space-y-3">{saved.map((item) => <article key={`${item.route}:${item.id}`} className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:flex-row sm:items-center"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10"><Bookmark className="text-amber-300" size={18} /></div><div className="min-w-0 flex-1"><p className="text-xs font-medium text-indigo-300">{item.moduleTitle} · {item.difficulty}</p><h2 className="mt-1 font-semibold leading-6 text-white">{item.question}</h2></div><div className="flex shrink-0 gap-2"><button onClick={() => navigate(`${item.route}/questions/${item.id}`)} className="inline-flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/20">Open <ArrowUpRight size={14} /></button><button onClick={() => toggleBookmark(item.id)} aria-label="Remove bookmark" className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-red-500/40 hover:text-red-300"><Trash2 size={15} /></button></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-10 text-center"><Bookmark className="mx-auto text-slate-500" size={30} /><h2 className="mt-4 font-semibold text-white">No bookmarks yet</h2><p className="mt-2 text-sm text-slate-400">Use the bookmark control on any question to save it here.</p></div>}
    </div>
  )
}
