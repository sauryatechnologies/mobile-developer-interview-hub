import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
} from 'lucide-react'

import DifficultyBadge from './DifficultyBadge'
import CodeBlock from './CodeBlock'

export default function QuestionAccordion({
  question,
  index,
  position,
  total,
  isExpanded,
  isCompleted,
  isBookmarked,
  onToggle,
  onBookmark,
  onComplete,
  onOpenDetails,
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}) {
  const answerId = `question-answer-${question.id}`

  return (
    <article
      className={`overflow-hidden rounded-xl border transition ${
        isExpanded
          ? 'border-indigo-500/50 bg-indigo-500/5'
          : 'border-slate-800 bg-slate-900/30 hover:border-slate-700'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={answerId}
        className="flex w-full items-center gap-3 p-3 text-left sm:p-4"
      >
        {isCompleted ? (
          <CheckCircle2 size={19} className="shrink-0 text-emerald-400" />
        ) : (
          <Circle size={19} className="shrink-0 text-slate-600" />
        )}

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Question {index + 1}</span>
            <DifficultyBadge level={question.difficulty} />
          </div>
          <p className="text-sm font-medium leading-6 text-slate-200 sm:text-base">
            {question.question}
          </p>
        </div>

        {isBookmarked && (
          <Bookmark
            size={16}
            className="shrink-0 text-amber-400"
            fill="currentColor"
          />
        )}
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isExpanded && (
        <div id={answerId} className="border-t border-slate-800 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500">
              {question.id.toUpperCase()}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onBookmark}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 transition hover:bg-slate-800"
              >
                <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
                {isBookmarked ? 'Saved' : 'Bookmark'}
              </button>
              <button
                type="button"
                onClick={onOpenDetails}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 transition hover:border-indigo-500 hover:text-white"
              >
                <ExternalLink size={15} /> Open details
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
            <h3 className="mb-3 text-sm font-semibold text-white">Detailed explanation</h3>
            <div className="whitespace-pre-line text-sm leading-7 text-slate-300">
              {question.answer.trim()}
            </div>
          </div>

          {question.code && (
            <div className="mt-4">
              <h3 className="mb-3 text-sm font-semibold text-indigo-400">Code example</h3>
              <CodeBlock code={question.code} language={question.language || "jsx"} />
            </div>
          )}

          {question.interviewAnswer && (
            <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
              <h3 className="text-sm font-semibold text-indigo-300">Interview-ready answer</h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-300">
                {question.interviewAnswer}
              </p>
            </div>
          )}

          {(question.platformNote || question.reactNativeRelevance) && (
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
              <h3 className="text-sm font-semibold text-white">
                {question.platformNote ? 'Platform relevance' : 'React Native relevance'}
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-400">
                {question.platformNote || question.reactNativeRelevance}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onComplete}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              isCompleted
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-indigo-500 text-white hover:bg-indigo-600'
            }`}
          >
            <CheckCircle2 size={18} />
            {isCompleted ? 'Mark as incomplete' : 'Mark as completed'}
          </button>

          <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              type="button"
              disabled={!canGoPrevious}
              onClick={onPrevious}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={17} /> Previous
            </button>
            <span className="text-xs text-slate-500">{position} / {total}</span>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={onNext}
              className="flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-2 text-sm font-medium text-indigo-300 transition hover:bg-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next question <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}
    </article>
  )
}
