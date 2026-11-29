import { javascriptModule } from '../../platforms/react-native/data/modules/javascript/module'
import { javascriptQuestions } from '../../platforms/react-native/data/modules/javascript/questions'

const PROGRESS_KEY = 'mobile-interview-hub-progress-v1'
const BOOKMARKS_KEY = 'mobile-interview-hub-bookmarks-v1'

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function getDashboardStats() {
  if (typeof window === 'undefined') {
    return {
      totalQuestions: javascriptQuestions.length,
      completedQuestions: 0,
      bookmarkedQuestions: 0,
      progressPercentage: 0,
      completedTopics: 0,
      totalTopics: javascriptModule.topics.length,
      achievements: 0,
    }
  }

  const progress = readJson(PROGRESS_KEY, {})
  const bookmarks = readJson(BOOKMARKS_KEY, [])
  const moduleProgress = progress?.[javascriptModule.id] || {}

  const completedQuestions = javascriptQuestions.filter(
    (question) => Boolean(moduleProgress[question.id]),
  ).length

  const completedTopics = javascriptModule.topics.filter((topic) =>
    topic.questionIds.length > 0 &&
    topic.questionIds.every((id) => Boolean(moduleProgress[id])),
  ).length

  const achievementThresholds = [1, 5, 10, javascriptQuestions.length]
  const achievements = achievementThresholds.filter(
    (threshold) => completedQuestions >= threshold,
  ).length

  return {
    totalQuestions: javascriptQuestions.length,
    completedQuestions,
    bookmarkedQuestions: Array.isArray(bookmarks) ? bookmarks.length : 0,
    progressPercentage: javascriptQuestions.length
      ? Math.round((completedQuestions / javascriptQuestions.length) * 100)
      : 0,
    completedTopics,
    totalTopics: javascriptModule.topics.length,
    achievements,
  }
}
