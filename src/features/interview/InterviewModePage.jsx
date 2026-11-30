import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Bookmark, CheckCircle2, CircleHelp,
  Clock3, Play, RotateCcw, Sparkles, Target, XCircle,
} from 'lucide-react'
import { platformRegistry } from '../../platforms/platformRegistry'
import useBookmarks from '../bookmarks/useBookmarks'
import { addToReviewQueue, removeFromReviewQueue, recordActivity, SESSION_KEY } from '../activity/activity'

const panel = 'rounded-2xl border border-slate-800 bg-slate-900/60'
const control = 'rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-indigo-500'

function shuffle(items) {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

function saveSession(session) {
  try {
    const history = JSON.parse(window.localStorage.getItem(SESSION_KEY) || '[]')
    const safeHistory = Array.isArray(history) ? history : []
    window.localStorage.setItem(SESSION_KEY, JSON.stringify([session, ...safeHistory].slice(0, 100)))
    window.dispatchEvent(new Event('learning-data-updated'))
  } catch (error) {
    console.error('Unable to save interview session:', error)
  }
}

export default function InterviewModePage() {
  const navigate = useNavigate()
  const { toggleBookmark, isBookmarked } = useBookmarks()
  const [moduleId, setModuleId] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [questionCount, setQuestionCount] = useState('10')
  const [session, setSession] = useState(null)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [ratings, setRatings] = useState({})
  const [finished, setFinished] = useState(false)

  const availableQuestions = useMemo(() => platformRegistry.flatMap((entry) => (
    entry.questions
      .filter((question) => moduleId === 'all' || entry.module.id === moduleId)
      .filter((question) => difficulty === 'all' || question.difficulty === difficulty)
      .map((question) => ({
        ...question,
        moduleId: entry.module.id,
        moduleTitle: entry.module.title,
        route: entry.route,
      }))
  )), [moduleId, difficulty])

  const current = session?.[index]
  const confidentCount = Object.values(ratings).filter((rating) => rating === 'confident').length
  const reviewCount = Object.values(ratings).filter((rating) => rating === 'review').length

  const startSession = () => {
    const selected = shuffle(availableQuestions).slice(0, Math.min(Number(questionCount), availableQuestions.length))
    if (!selected.length) return
    setSession(selected)
    setIndex(0)
    setRatings({})
    setRevealed(false)
    setFinished(false)
  }

  const rateQuestion = (rating) => {
    if (!current) return
    setRatings((previous) => ({ ...previous, [current.id]: rating }))
    if (rating === 'review') {
      addToReviewQueue({
        moduleId: current.moduleId,
        moduleTitle: current.moduleTitle,
        questionId: current.id,
        question: current.question,
      })
    } else {
      removeFromReviewQueue(current.moduleId, current.id)
    }
    if (index === session.length - 1) {
      const nextRatings = { ...ratings, [current.id]: rating }
      const confident = Object.values(nextRatings).filter((item) => item === 'confident').length
      const needsReview = Object.values(nextRatings).filter((item) => item === 'review').length
      const result = {
        id: `${Date.now()}`,
        date: new Date().toISOString(),
        mode: 'interview',
        moduleId,
        difficulty,
        total: session.length,
        confident,
        needsReview,
        percentage: Math.round((confident / session.length) * 100),
        results: session.map((item) => ({
          moduleId: item.moduleId,
          questionId: item.id,
          rating: nextRatings[item.id],
        })),
      }
      saveSession(result)
      recordActivity('interview-session', { score: result.percentage, total: result.total })
      setFinished(true)
    } else {
      setIndex((previous) => previous + 1)
      setRevealed(false)
    }
  }

  const reset = () => {
    setSession(null)
    setIndex(0)
    setRevealed(false)
    setRatings({})
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <button onClick={reset} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> Interview setup</button>
        <section className={`${panel} p-7 text-center sm:p-10`}>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10"><Sparkles className="text-indigo-300" size={28} /></div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-indigo-300">Session complete</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Interview practice results</h1>
          <p className="mt-5 text-5xl font-bold text-white">{Math.round((confidentCount / session.length) * 100)}%</p>
          <p className="mt-2 text-sm text-slate-400">Self-rated confidence</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-950 p-4"><p className="text-2xl font-bold text-white">{session.length}</p><p className="mt-1 text-xs text-slate-500">Questions</p></div>
            <div className="rounded-xl bg-emerald-500/10 p-4"><p className="text-2xl font-bold text-emerald-300">{confidentCount}</p><p className="mt-1 text-xs text-slate-500">Confident</p></div>
            <div className="rounded-xl bg-amber-500/10 p-4"><p className="text-2xl font-bold text-amber-300">{reviewCount}</p><p className="mt-1 text-xs text-slate-500">To revise</p></div>
          </div>
          <p className="mt-6 text-sm text-slate-400">Questions marked for revision have been added to your Revision Center.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400"><RotateCcw size={16} /> New session</button>
            <button onClick={() => navigate('/revision')} className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800">Open revision center</button>
          </div>
        </section>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-4xl space-y-7">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Practice like it's interview day</p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Interview Simulator</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Build confidence with a randomized set of questions. Reveal the model answer only after you have tried answering aloud, then rate how well you knew it.</p>
        </div>
        <div className={`${panel} p-6 sm:p-8`}>
          <div className="mb-6 flex items-center gap-3"><div className="rounded-xl bg-indigo-500/10 p-3"><Target className="text-indigo-300" size={22} /></div><div><h2 className="font-semibold text-white">Configure your session</h2><p className="text-xs text-slate-500">Choose what you want to practice</p></div></div>
          <div className="grid gap-5 sm:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-300">Learning module<select className={`${control} w-full`} value={moduleId} onChange={(event) => setModuleId(event.target.value)}><option value="all">All modules</option>{platformRegistry.map((entry) => <option key={entry.module.id} value={entry.module.id}>{entry.module.title}</option>)}</select></label>
            <label className="space-y-2 text-sm text-slate-300">Difficulty<select className={`${control} w-full`} value={difficulty} onChange={(event) => setDifficulty(event.target.value)}><option value="all">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
            <label className="space-y-2 text-sm text-slate-300">Questions per session<select className={`${control} w-full`} value={questionCount} onChange={(event) => setQuestionCount(event.target.value)}><option value="5">5 questions</option><option value="10">10 questions</option><option value="15">15 questions</option><option value="20">20 questions</option></select></label>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <div><p className="text-sm font-semibold text-white">{availableQuestions.length} questions available</p><p className="mt-1 text-xs text-slate-500">A random set will be selected when you begin.</p></div>
            <button onClick={startSession} disabled={!availableQuestions.length} className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"><Play size={16} /> Start interview</button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[['Think first','Try to explain your answer out loud before revealing the explanation.'],['Review honestly','Mark questions you struggled with so they return in your revision queue.'],['Repeat regularly','Use different random sets to cover more of the question bank.']].map(([title,description],i)=><div key={title} className={`${panel} p-5`}><p className="text-sm font-semibold text-white">{String(i+1).padStart(2,'0')} · {title}</p><p className="mt-2 text-sm leading-6 text-slate-400">{description}</p></div>)}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-indigo-300">{current.moduleTitle}</p><h1 className="mt-1 text-2xl font-bold text-white">Interview question</h1></div><span className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300">Question {index+1} of {session.length}</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-indigo-500 transition-all" style={{width:`${((index+1)/session.length)*100}%`}} /></div>
      <article className={`${panel} p-6 sm:p-8`}>
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">{current.difficulty || 'Interview'} · {current.id}</span><button onClick={() => toggleBookmark(current.id)} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"><Bookmark size={14} fill={isBookmarked(current.id) ? 'currentColor' : 'none'} />{isBookmarked(current.id) ? 'Saved' : 'Bookmark'}</button></div>
        <h2 className="mt-6 text-xl font-semibold leading-8 text-white">{current.question}</h2>
        {!revealed ? <div className="mt-7 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5"><div className="flex items-center gap-2 text-sm font-semibold text-indigo-200"><CircleHelp size={17} /> Take a moment to answer</div><p className="mt-2 text-sm leading-6 text-slate-400">Explain your approach as if an interviewer were listening. When you're ready, reveal the detailed explanation and compare your answer.</p><button onClick={() => setRevealed(true)} className="mt-4 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400">Reveal answer</button></div> : <div className="mt-6 space-y-5"><div><h3 className="mb-2 text-sm font-semibold text-indigo-300">Detailed explanation</h3><p className="whitespace-pre-line text-sm leading-7 text-slate-300">{current.answer}</p></div>{current.code && <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-6 text-slate-200"><code>{current.code}</code></pre>}{current.interviewAnswer && <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4"><h3 className="mb-2 text-sm font-semibold text-emerald-300">Interview-ready answer</h3><p className="whitespace-pre-line text-sm leading-6 text-slate-300">{current.interviewAnswer}</p></div>}<div className="border-t border-slate-800 pt-5"><p className="mb-3 text-sm font-semibold text-white">How confident were you?</p><div className="grid gap-3 sm:grid-cols-2"><button onClick={() => rateQuestion('confident')} className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"><CheckCircle2 size={17} /> I knew this</button><button onClick={() => rateQuestion('review')} className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-500/20"><XCircle size={17} /> Needs revision</button></div></div></div>}
      </article>
      <div className="flex items-center justify-between"><button onClick={() => index === 0 ? reset() : (setIndex((value) => value-1),setRevealed(false))} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> {index === 0 ? 'Exit session' : 'Previous'}</button><span className="inline-flex items-center gap-2 text-xs text-slate-500"><Clock3 size={14} /> Self-paced session</span></div>
    </div>
  )
}
