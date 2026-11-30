import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, CheckCircle2 } from 'lucide-react'

import { reactNativeQuestions } from '../data/modules/react-native/questions'
import { reactNativeRelatedQuestionMap } from '../data/modules/react-native/relatedQuestions'
import CodeBlock from '../../../components/common/CodeBlock'
import DifficultyBadge from '../../../components/common/DifficultyBadge'
import ExpandableAnswer from '../../../components/common/ExpandableAnswer'
import useBookmarks from '../../../features/bookmarks/useBookmarks'
import useProgress from '../../../features/progress/useProgress'

export default function ReactNativeQuestionDetailPage() {
  const { questionId } = useParams()
  const navigate = useNavigate()
  const question = reactNativeQuestions.find((item) => item.id === questionId)
  const { toggleBookmark, isBookmarked } = useBookmarks()
  const { toggleQuestion, isCompleted } = useProgress('react-native-fundamentals')

  if (!question) {
    return (
      <div className="p-8 text-center text-slate-300">
        <h2 className="text-xl font-semibold">Question not found</h2>
        <button onClick={() => navigate('/react-native')} className="mt-4 text-indigo-400 hover:text-indigo-300">
          Back to React Native module
        </button>
      </div>
    )
  }

  const relatedIds = reactNativeRelatedQuestionMap[question.id] || []
  const relatedQuestions = reactNativeQuestions.filter((item) => relatedIds.includes(item.id))

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <button
        onClick={() => navigate('/react-native')}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={16} /> Back to module
      </button>

      <article className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">{question.id}</span>
          <div className="flex flex-wrap items-center gap-3">
            <DifficultyBadge level={question.difficulty} />
            <button
              onClick={() => toggleBookmark(question.id)}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              <Bookmark size={16} fill={isBookmarked(question.id) ? 'currentColor' : 'none'} />
              {isBookmarked(question.id) ? 'Saved' : 'Bookmark'}
            </button>
          </div>
        </div>

        <h1 className="mt-5 text-2xl font-bold text-white">{question.question}</h1>

        <div className="mt-6">
          <ExpandableAnswer title="Detailed explanation">
            <div className="whitespace-pre-line">{question.answer.trim()}</div>
          </ExpandableAnswer>
        </div>

        {question.code && (
          <div className="mt-6">
            <h2 className="mb-3 text-sm font-semibold text-indigo-400">Code example</h2>
            <CodeBlock code={question.code} language="jsx" />
          </div>
        )}

        {question.interviewAnswer && (
          <div className="mt-6 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
            <h3 className="mb-2 font-semibold text-indigo-300">Interview-ready answer</h3>
            <p className="whitespace-pre-line text-sm leading-7 text-slate-300">{question.interviewAnswer}</p>
          </div>
        )}

        {question.reactNativeRelevance && (
          <div className="mt-5">
            <h3 className="mb-2 font-semibold text-white">React Native relevance</h3>
            <p className="whitespace-pre-line text-sm leading-7 text-slate-300">{question.reactNativeRelevance}</p>
          </div>
        )}

        <button
          onClick={() => toggleQuestion(question.id)}
          className={`mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${isCompleted(question.id) ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-indigo-500 text-white hover:bg-indigo-600'}`}
        >
          <CheckCircle2 size={18} />
          {isCompleted(question.id) ? 'Mark as incomplete' : 'Mark as completed'}
        </button>
      </article>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Related questions</h2>
        {relatedQuestions.length ? relatedQuestions.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(`/react-native/questions/${item.id}`)}
            className="block w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-left text-sm text-slate-300 hover:border-indigo-500"
          >
            <span className="mr-2 text-indigo-400">{item.id}</span>
            {item.question}
          </button>
        )) : (
          <p className="text-sm text-slate-500">No related questions are available yet.</p>
        )}
      </section>
    </div>
  )
}
