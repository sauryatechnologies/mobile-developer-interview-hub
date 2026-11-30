import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react'
import { recordActivity } from '../activity/activity'
import { reactNativeQuizQuestions } from '../../platforms/react-native/data/modules/react-native/quizQuestions'

export default function ReactNativeQuizPage() {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const [finalScore, setFinalScore] = useState(0)

  const totalQuestions = reactNativeQuizQuestions.length
  const currentQuestion = reactNativeQuizQuestions[currentIndex]

  const handleNext = () => {
    if (!selectedAnswer) return

    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: selectedAnswer,
    }
    setAnswers(updatedAnswers)

    if (currentIndex === totalQuestions - 1) {
      const score = reactNativeQuizQuestions.reduce(
        (total, question) => total + (updatedAnswers[question.id] === question.correctAnswer ? 1 : 0),
        0,
      )
      setFinalScore(score)
      recordActivity('quiz-completed', { moduleId: 'react-native-fundamentals', score, total: totalQuestions })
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

  if (!totalQuestions) {
    return <p className="p-8 text-center text-slate-400">No quiz questions are available.</p>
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
            <button onClick={restartQuiz} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-500">
              Try again
            </button>
            <button onClick={() => navigate('/react-native')} className="rounded-lg border border-slate-700 px-5 py-2.5 text-slate-300 hover:bg-slate-800">
              Back to module
            </button>
          </div>
        </div>
      </div>
    )
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate('/react-native')} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> Back to React Native
      </button>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-indigo-400">React Native practice</p>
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
              <button
                key={option.value}
                disabled={Boolean(selectedAnswer)}
                onClick={() => setSelectedAnswer(option.value)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm text-slate-200 transition ${optionStyle}`}
              >
                <span>
                  <span className="mr-3 font-semibold text-indigo-400">{option.value}.</span>
                  {option.label}
                </span>
                {selectedAnswer && correct && <CheckCircle2 size={18} className="text-emerald-400" />}
                {selected && !correct && <XCircle size={18} className="text-red-400" />}
              </button>
            )
          })}
        </div>

        {selectedAnswer && (
          <div className="mt-5 rounded-xl bg-slate-800 p-4">
            <p className={`font-semibold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
              {isCorrect ? 'Correct answer!' : 'Not quite. Review this explanation.'}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{currentQuestion.explanation}</p>
          </div>
        )}

        <button
          disabled={!selectedAnswer}
          onClick={handleNext}
          className="mt-6 w-full rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {currentIndex === totalQuestions - 1 ? 'Finish quiz' : 'Next question'}
        </button>
      </div>
    </div>
  )
}
