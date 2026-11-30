import { useCallback, useEffect, useMemo, useState } from 'react'
import { recordActivity } from '../activity/activity'

const STORAGE_KEY = 'mobile-interview-hub-progress-v1'
const CHANGE_EVENT = 'learning-data-updated'

function readProgress() {
  if (typeof window === 'undefined') return {}

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {}
  } catch {
    return {}
  }
}

export default function useProgress(moduleId) {
  const [progress, setProgress] = useState(readProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
      window.dispatchEvent(new Event(CHANGE_EVENT))
    } catch (error) {
      console.error('Unable to save learning progress:', error)
    }
  }, [progress])

  useEffect(() => {
    const syncFromStorage = (event) => {
      if (event.type === 'storage' && event.key && event.key !== STORAGE_KEY) return

      const nextProgress = readProgress()
      setProgress((previous) => (
        JSON.stringify(previous) === JSON.stringify(nextProgress)
          ? previous
          : nextProgress
      ))
    }

    window.addEventListener('storage', syncFromStorage)
    window.addEventListener(CHANGE_EVENT, syncFromStorage)
    return () => {
      window.removeEventListener('storage', syncFromStorage)
      window.removeEventListener(CHANGE_EVENT, syncFromStorage)
    }
  }, [])

  const moduleProgress = useMemo(
    () => progress[moduleId] || {},
    [progress, moduleId],
  )

  const toggleQuestion = useCallback((questionId) => {
    setProgress((previous) => {
      const currentModule = previous[moduleId] || {}
      const nextModule = { ...currentModule }

      if (nextModule[questionId]) {
        delete nextModule[questionId]
      } else {
        nextModule[questionId] = true
      }

      return { ...previous, [moduleId]: nextModule }
    })

    if (!moduleProgress[questionId]) {
      recordActivity('question-completed', { moduleId, questionId })
    }
  }, [moduleId, moduleProgress])

  const isCompleted = useCallback(
    (questionId) => Boolean(moduleProgress[questionId]),
    [moduleProgress],
  )

  const getStats = useCallback((questions) => {
    const total = questions.length
    const completed = questions.filter(
      (question) => Boolean(moduleProgress[question.id]),
    ).length

    return {
      total,
      completed,
      remaining: total - completed,
      percentage: total ? Math.round((completed / total) * 100) : 0,
      isCompleted: total > 0 && completed === total,
    }
  }, [moduleProgress])

  return { toggleQuestion, isCompleted, getStats }
}
