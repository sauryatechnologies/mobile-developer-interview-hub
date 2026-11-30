import { useRef, useState } from 'react'
import { AlertTriangle, Download, FileUp, HardDrive, RotateCcw, ShieldCheck } from 'lucide-react'
import { STUDY_GOAL_KEY, SESSION_KEY, REVIEW_KEY } from '../activity/activity'

const STORAGE_KEYS = [
  'mobile-interview-hub-progress-v1',
  'mobile-interview-hub-bookmarks-v1',
  'mobile-interview-hub-activity-v1',
  STUDY_GOAL_KEY,
  SESSION_KEY,
  REVIEW_KEY,
]
const APP_NAME = 'mobile-interview-hub'

function readBackupData() {
  return STORAGE_KEYS.reduce((data, key) => {
    const value = window.localStorage.getItem(key)
    if (value !== null) data[key] = value
    return data
  }, {})
}

export default function SettingsPage() {
  const fileRef = useRef(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const exportData = () => {
    const backup = {
      app: APP_NAME,
      version: 1,
      exportedAt: new Date().toISOString(),
      data: readBackupData(),
    }
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `mobile-interview-hub-backup-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setError('')
    setMessage('Your backup file has been generated.')
  }

  const importData = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setMessage('')
    setError('')
    try {
      const backup = JSON.parse(await file.text())
      if (backup?.app !== APP_NAME || backup?.version !== 1 || !backup.data || typeof backup.data !== 'object') {
        throw new Error('This file is not a supported Mobile Developer Hub backup.')
      }
      const confirmed = window.confirm('Import this backup? Existing learning data for the included sections will be replaced.')
      if (!confirmed) return
      STORAGE_KEYS.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(backup.data, key)) {
          const raw = backup.data[key]
          if (typeof raw !== 'string') throw new Error(`Invalid backup data for ${key}.`)
          JSON.parse(raw)
        }
      })
      STORAGE_KEYS.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(backup.data, key)) {
          window.localStorage.setItem(key, backup.data[key])
        }
      })
      window.dispatchEvent(new Event('learning-data-updated'))
      setMessage('Backup imported successfully. Your learning data has been restored.')
    } catch (importError) {
      setError(importError.message || 'Unable to import this backup file.')
    } finally {
      event.target.value = ''
    }
  }

  const clearData = () => {
    const confirmed = window.confirm('Delete all learning progress, bookmarks, activity, revision items, interview history, and daily goal from this browser? This cannot be undone. Export a backup first if you may need this data.')
    if (!confirmed) return
    STORAGE_KEYS.forEach((key) => window.localStorage.removeItem(key))
    window.dispatchEvent(new Event('learning-data-updated'))
    setError('')
    setMessage('All Mobile Developer Hub data has been cleared from this browser.')
  }

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">Manage your learning space</p><h1 className="mt-2 text-3xl font-bold text-white">Settings & Data</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Your progress is stored locally in this browser. Create backups regularly so you can move your learning history to another browser or device.</p></header>
      {(message || error) && <div role="status" className={`rounded-xl border p-4 text-sm ${error ? 'border-red-500/30 bg-red-500/10 text-red-300' : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'}`}>{error || message}</div>}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-7">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-indigo-500/10 p-3"><HardDrive className="text-indigo-300" size={21} /></div><div><h2 className="font-semibold text-white">Backup and restore</h2><p className="mt-1 text-xs text-slate-500">Export or import your browser-based learning data</p></div></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5"><Download className="text-emerald-300" size={21} /><h3 className="mt-3 font-semibold text-white">Export backup</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">Download progress, bookmarks, activity, daily goal, revision queue, and interview history as a JSON file.</p><button onClick={exportData} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"><Download size={15} /> Download backup</button></div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5"><FileUp className="text-cyan-300" size={21} /><h3 className="mt-3 font-semibold text-white">Import backup</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">Restore data from a Mobile Developer Hub JSON backup created by this app.</p><input ref={fileRef} type="file" accept="application/json,.json" onChange={importData} className="hidden" /><button onClick={() => fileRef.current?.click()} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800"><FileUp size={15} /> Choose backup file</button></div>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-7">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-500/10 p-3"><ShieldCheck className="text-emerald-300" size={21} /></div><div><h2 className="font-semibold text-white">Privacy and storage</h2><p className="mt-1 text-xs text-slate-500">How your learning data is handled</p></div></div>
        <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-400"><li>• Your learning data is stored in this browser's localStorage.</li><li>• This version does not send your progress to a server or sync it across devices.</li><li>• Clearing browser site data may remove your learning history. Keep a JSON backup if you want to preserve it.</li><li>• Imported backups replace only the data sections included in that backup.</li></ul>
      </section>
      <section className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
        <div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 text-red-300" size={21} /><div className="flex-1"><h2 className="font-semibold text-white">Reset local learning data</h2><p className="mt-2 text-sm leading-6 text-slate-400">Permanently remove all saved progress, bookmarks, daily activity, revision items, interview sessions, and your daily goal from this browser.</p><button onClick={clearData} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/10"><RotateCcw size={15} /> Clear all learning data</button></div></div>
      </section>
      <p className="text-center text-xs text-slate-500">Mobile Developer Interview Hub · Local-first learning workspace</p>
    </div>
  )
}
