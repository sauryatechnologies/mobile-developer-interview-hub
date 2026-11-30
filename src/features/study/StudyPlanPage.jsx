import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Flame, Target, History, TrendingUp } from 'lucide-react'
import { ACTIVITY_CHANGE_EVENT, readActivity, STUDY_GOAL_KEY, SESSION_KEY } from '../activity/activity'

function dayKey(date) {
  const value = new Date(date)
  return `${value.getFullYear()}-${String(value.getMonth()+1).padStart(2,'0')}-${String(value.getDate()).padStart(2,'0')}`
}
function readGoal() {
  try {
    const value = Number(window.localStorage.getItem(STUDY_GOAL_KEY))
    return [5, 10, 15, 20, 30].includes(value) ? value : 5
  } catch { return 5 }
}
function readSessions() {
  try {
    const value = JSON.parse(window.localStorage.getItem(SESSION_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch { return [] }
}

export default function StudyPlanPage() {
  const [goal, setGoal] = useState(readGoal)
  const [activity, setActivity] = useState(readActivity)
  const [sessions, setSessions] = useState(readSessions)
  useEffect(() => {
    const refresh = () => {
      setActivity(readActivity())
      setSessions(readSessions())
      setGoal(readGoal())
    }
    window.addEventListener('learning-data-updated', refresh)
    window.addEventListener(ACTIVITY_CHANGE_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('learning-data-updated', refresh)
      window.removeEventListener(ACTIVITY_CHANGE_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])
  const counts = useMemo(() => activity.reduce((map, item) => {
    const key = dayKey(item.date)
    map[key] = (map[key] || 0) + 1
    return map
  }, {}), [activity])
  const today = dayKey(new Date())
  const todayCount = counts[today] || 0
  const progress = Math.min(100, Math.round((todayCount / goal) * 100))
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6-index))
    const key = dayKey(date)
    return { key, label: date.toLocaleDateString(undefined, { weekday: 'short' }), count: counts[key] || 0, isToday: key === today }
  })
  const activeDays = new Set(Object.keys(counts))
  let streak = 0
  const cursor = new Date()
  if (!activeDays.has(today)) cursor.setDate(cursor.getDate()-1)
  while (activeDays.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate()-1) }
  const recentSessions = sessions.slice(0, 5)

  const updateGoal = (value) => {
    setGoal(value)
    window.localStorage.setItem(STUDY_GOAL_KEY, String(value))
    window.dispatchEvent(new Event('learning-data-updated'))
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Consistency builds confidence</p><h1 className="mt-2 text-3xl font-bold text-white">Study Plan & Analytics</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Set a daily target, build a learning streak, and review your recent interview practice sessions.</p></header>
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><div className="flex items-center gap-2 text-amber-300"><Flame size={18} /><span className="text-xs font-semibold uppercase tracking-wide">Current streak</span></div><p className="mt-4 text-3xl font-bold text-white">{streak} days</p><p className="mt-1 text-xs text-slate-500">Consecutive active days</p></div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><div className="flex items-center gap-2 text-indigo-300"><CalendarDays size={18} /><span className="text-xs font-semibold uppercase tracking-wide">Today's activity</span></div><p className="mt-4 text-3xl font-bold text-white">{todayCount}</p><p className="mt-1 text-xs text-slate-500">Learning actions recorded</p></div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"><div className="flex items-center gap-2 text-emerald-300"><TrendingUp size={18} /><span className="text-xs font-semibold uppercase tracking-wide">Interview sessions</span></div><p className="mt-4 text-3xl font-bold text-white">{sessions.length}</p><p className="mt-1 text-xs text-slate-500">Saved practice sessions</p></div>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-indigo-300"><Target size={19} /><h2 className="font-semibold text-white">Daily learning goal</h2></div><p className="mt-2 text-sm text-slate-400">Choose how many learning actions you'd like to complete each day.</p></div><select value={goal} onChange={(event) => updateGoal(Number(event.target.value))} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"><option value="5">5 per day</option><option value="10">10 per day</option><option value="15">15 per day</option><option value="20">20 per day</option><option value="30">30 per day</option></select></div>
        <div className="mt-6 flex items-end justify-between"><p className="text-3xl font-bold text-white">{todayCount}<span className="text-base font-normal text-slate-500"> / {goal}</span></p><p className="text-sm font-semibold text-indigo-300">{progress}%</p></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-indigo-500 transition-all" style={{width:`${progress}%`}} /></div>
        <p className="mt-3 text-xs text-slate-500">{todayCount >= goal ? 'Daily target reached. Great work!' : `${goal-todayCount} more actions to reach today's target.`}</p>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-6 flex items-center gap-2"><CalendarDays className="text-cyan-300" size={19} /><div><h2 className="font-semibold text-white">Last seven days</h2><p className="mt-1 text-xs text-slate-500">Activity recorded in this browser</p></div></div>
        <div className="grid grid-cols-7 gap-2 sm:gap-4">{week.map((day) => <div key={day.key} className="text-center"><div className="flex h-28 items-end justify-center rounded-xl bg-slate-950 p-2"><div className={`w-full rounded-md ${day.count ? 'bg-indigo-500' : 'bg-slate-800'}`} style={{height:`${Math.max(8,Math.min(100,day.count*12))}%`}} title={`${day.count} actions`} /></div><p className={`mt-2 text-xs ${day.isToday ? 'font-bold text-indigo-300' : 'text-slate-500'}`}>{day.label}</p><p className="mt-1 text-xs text-slate-400">{day.count}</p></div>)}</div>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-5 flex items-center gap-2"><History className="text-amber-300" size={19} /><h2 className="font-semibold text-white">Recent interview sessions</h2></div>
        {recentSessions.length ? <div className="space-y-3">{recentSessions.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950/70 p-4"><div><p className="text-sm font-medium text-white">{item.total} question mock interview</p><p className="mt-1 text-xs text-slate-500">{new Date(item.date).toLocaleString()}</p></div><div className="text-right"><p className="text-lg font-bold text-indigo-300">{item.percentage}%</p><p className="text-xs text-slate-500">{item.confident} confident · {item.needsReview} to revise</p></div></div>)}</div> : <p className="rounded-xl bg-slate-950/60 p-5 text-sm text-slate-400">Your completed interview simulator sessions will appear here.</p>}
      </section>
      <p className="text-center text-xs text-slate-500">Activity is calculated from actions recorded after this update. Historical activity from before this feature was added cannot be reconstructed.</p>
    </div>
  )
}
