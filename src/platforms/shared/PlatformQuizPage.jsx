import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { getPlatformById } from '../platformRegistry'
import { recordActivity } from '../../features/activity/activity'

export default function PlatformQuizPage({ moduleId }) {
  const navigate = useNavigate()
  const entry = getPlatformById(moduleId)
  const quizQuestions = entry?.quizQuestions || []
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const [finalScore, setFinalScore] = useState(0)

  if (!entry || !quizQuestions.length) {
    return <p className="p-8 text-center text-slate-400">No quiz questions are available.</p>
  }

  const currentQuestion = quizQuestions[currentIndex]
  const totalQuestions = quizQuestions.length

  const handleNext = () => {
    if (!selectedAnswer) return
    const updatedAnswers = { ...answers, [currentQuestion.id]: selectedAnswer }
    setAnswers(updatedAnswers)

    if (currentIndex === totalQuestions - 1) {
      const score = quizQuestions.reduce(
        (total, question) => total + (updatedAnswers[question.id] === question.correctAnswer ? 1 : 0),
        0,
      )
      setFinalScore(score)
      recordActivity('quiz-completed', { moduleId, score, total: totalQuestions })
      setFinished(true)
      return
    }
    setCurrentIndex((previous) => previous + 1)
    setSelectedAnswer(null)
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setAnswers({})
    setFinalScore(0)
    setFinished(false)
  }

  if (finished) {
    const percentage = Math.round((finalScore / totalQuestions) * 100)
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
          <CheckCircle2 className="mx-auto mb-4 text-emerald-400" size={44} />
          <h1 className="text-2xl font-bold text-white">Practice completed!</h1>
          <p className="mt-4 text-4xl font-bold text-indigo-400">{finalScore}/{totalQuestions}</p>
          <p className="mt-2 text-slate-400">You scored {percentage}%</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={restartQuiz} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-500">Try again</button>
            <button onClick={() => navigate(entry.route)} className="rounded-lg border border-slate-700 px-5 py-2.5 text-slate-300 hover:bg-slate-800">Back to module</button>
          </div>
        </div>
      </div>
    )
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate(entry.route)} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> Back to {entry.module.title}
      </button>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-indigo-400">{entry.module.title} practice</p>
          <h1 className="text-2xl font-bold text-white">Test your knowledge</h1>
        </div>
        <span className="text-sm text-slate-400">{currentIndex + 1} / {totalQuestions}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }} />
      </div>

      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <h2 className="text-lg font-semibold leading-8 text-white">{currentQuestion.question}</h2>
        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option) => {
            const selected = selectedAnswer === option.value
            const correct = option.value === currentQuestion.correctAnswer
            let optionStyle = 'border-slate-700 hover:border-indigo-500 hover:bg-slate-800'
            if (selected) optionStyle = 'border-indigo-500 bg-indigo-500/10'
            if (selectedAnswer && correct) optionStyle = 'border-emerald-500 bg-emerald-500/10'
            if (selected && !correct) optionStyle = 'border-red-500 bg-red-500/10'
            return (
              <button key={option.value} disabled={Boolean(selectedAnswer)} onClick={() => setSelectedAnswer(option.value)} className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition ${optionStyle} disabled:cursor-default`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-300">{option.value}</span>
                <span className="leading-6 text-slate-200">{option.label}</span>
              </button>
            )
          })}
        </div>

        {selectedAnswer && (
          <div className={`mt-5 rounded-xl p-4 ${isCorrect ? 'border border-emerald-500/30 bg-emerald-500/10' : 'border border-red-500/30 bg-red-500/10'}`}>
            <p className={`font-semibold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>{isCorrect ? 'Correct answer!' : 'Not quite. Review the explanation.'}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button onClick={handleNext} disabled={!selectedAnswer} className="rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40">
            {currentIndex === totalQuestions - 1 ? 'Finish quiz' : 'Next question'}
          </button>
        </div>
      </div>
    </div>
  )
}
