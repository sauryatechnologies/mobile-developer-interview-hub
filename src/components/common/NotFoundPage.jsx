import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10"><Compass size={30} className="text-indigo-300" /></div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-indigo-300">404 · Page not found</p>
      <h1 className="mt-2 text-3xl font-bold text-white">This route doesn't exist</h1>
      <p className="mt-3 text-sm leading-6 text-slate-400">The page may have moved, or the URL may be incorrect. Head back to your dashboard to continue learning.</p>
      <button onClick={() => navigate('/')} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400"><ArrowLeft size={16} /> Back to dashboard</button>
    </div>
  )
}
