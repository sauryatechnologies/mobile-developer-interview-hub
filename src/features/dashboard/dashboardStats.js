
import { javascriptModule } from '../../platforms/react-native/data/modules/javascript/module'
import { javascriptQuestions } from '../../platforms/react-native/data/modules/javascript/questions'
import { reactNativeModule } from '../../platforms/react-native/data/modules/react-native/module'
import { reactNativeQuestions } from '../../platforms/react-native/data/modules/react-native/questions'

const PROGRESS_KEY = 'mobile-interview-hub-progress-v1'
const BOOKMARKS_KEY = 'mobile-interview-hub-bookmarks-v1'

export const dashboardModules = [
  {
    module: javascriptModule,
    questions: javascriptQuestions,
    route: '/javascript',
  },
  {
    module: reactNativeModule,
    questions: reactNativeQuestions,
    route: '/react-native',
  },
]

export const ALL_MODULES_ID = 'all'

function readJson(key, fallback) {
  if (typeof window === 'undefined') return fallback

  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function getTopicTitle(topic) {
  return topic.title || topic.name || topic.label || topic.id || 'Untitled topic'
}

function getModuleStats(entry, progress) {
  const moduleProgress = progress?.[entry.module.id] || {}
  const totalQuestions = entry.questions.length

  const completedQuestions = entry.questions.filter(
    (question) => Boolean(moduleProgress[question.id]),
  ).length

  const topics = Array.isArray(entry.module.topics)
    ? entry.module.topics
    : []

  const topicStats = topics.map((topic) => {
    const questionIds = Array.isArray(topic.questionIds)
      ? topic.questionIds
      : []

    const completed = questionIds.filter(
      (questionId) => Boolean(moduleProgress[questionId]),
    ).length

    const total = questionIds.length

    return {
      topicId: topic.id,
      topicTitle: getTopicTitle(topic),
      moduleId: entry.module.id,
      moduleTitle: entry.module.title,
      totalQuestions: total,
      completedQuestions: completed,
      remainingQuestions: total - completed,
      progressPercentage: total
        ? Math.round((completed / total) * 100)
        : 0,
      isCompleted: total > 0 && completed === total,
    }
  })

  const completedTopics = topicStats.filter(
    (topic) => topic.isCompleted,
  ).length

  return {
    moduleId: entry.module.id,
    moduleTitle: entry.module.title,
    totalQuestions,
    completedQuestions,
    remainingQuestions: totalQuestions - completedQuestions,
    progressPercentage: totalQuestions
      ? Math.round((completedQuestions / totalQuestions) * 100)
      : 0,
    completedTopics,
    totalTopics: topics.length,
    topicStats,
  }
}

export function getDashboardStats(selectedModuleId = ALL_MODULES_ID) {
  const progress = readJson(PROGRESS_KEY, {})
  const bookmarks = readJson(BOOKMARKS_KEY, [])

  const selectedEntries = selectedModuleId === ALL_MODULES_ID
    ? dashboardModules
    : dashboardModules.filter(
      (entry) => entry.module.id === selectedModuleId,
    )

  const moduleStats = selectedEntries.map(
    (entry) => getModuleStats(entry, progress),
  )

  const totalQuestions = moduleStats.reduce(
    (sum, item) => sum + item.totalQuestions,
    0,
  )

  const completedQuestions = moduleStats.reduce(
    (sum, item) => sum + item.completedQuestions,
    0,
  )

  const totalTopics = moduleStats.reduce(
    (sum, item) => sum + item.totalTopics,
    0,
  )

  const completedTopics = moduleStats.reduce(
    (sum, item) => sum + item.completedTopics,
    0,
  )

  const selectedQuestionIds = new Set(
    selectedEntries.flatMap((entry) =>
      entry.questions.map((question) => question.id),
    ),
  )

  const bookmarkedQuestions = Array.isArray(bookmarks)
    ? bookmarks.filter((id) => selectedQuestionIds.has(id)).length
    : 0

  const achievementThresholds = [
    ...new Set(
      [1, 5, 10, totalQuestions].filter((value) => value > 0),
    ),
  ]

  const achievements = achievementThresholds.filter(
    (threshold) => completedQuestions >= threshold,
  ).length

  const topicStats = moduleStats.flatMap(
    (item) => item.topicStats,
  )

  return {
    totalQuestions,
    completedQuestions,
    remainingQuestions: totalQuestions - completedQuestions,
    bookmarkedQuestions,
    progressPercentage: totalQuestions
      ? Math.round((completedQuestions / totalQuestions) * 100)
      : 0,
    completedTopics,
    totalTopics,
    remainingTopics: totalTopics - completedTopics,
    achievements,
    moduleStats,
    topicStats,
    totalModules: selectedEntries.length,
    selectedModuleTitle: selectedModuleId === ALL_MODULES_ID
      ? 'All learning modules'
      : selectedEntries[0]?.module.title || 'Learning module',
  }
}
