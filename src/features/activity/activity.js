const ACTIVITY_KEY = 'mobile-interview-hub-activity-v1'
export const ACTIVITY_CHANGE_EVENT = 'activity-data-updated'
export const STUDY_GOAL_KEY = 'mobile-interview-hub-daily-goal-v1'
export const SESSION_KEY = 'mobile-interview-hub-sessions-v1'
export const REVIEW_KEY = 'mobile-interview-hub-review-v1'

function readArray(key) {
  if (typeof window === 'undefined') return []
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function readActivity() {
  return readArray(ACTIVITY_KEY)
}

export function recordActivity(kind = 'study', details = {}) {
  if (typeof window === 'undefined') return
  const activity = readActivity()
  activity.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    kind,
    date: new Date().toISOString(),
    ...details,
  })
  try {
    window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity.slice(-500)))
    window.dispatchEvent(new Event(ACTIVITY_CHANGE_EVENT))
  } catch (error) {
    console.error('Unable to save learning activity:', error)
  }
}

export function readReviewQueue() {
  return readArray(REVIEW_KEY)
}

export function saveReviewQueue(items) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(REVIEW_KEY, JSON.stringify(items))
    window.dispatchEvent(new Event('learning-data-updated'))
  } catch (error) {
    console.error('Unable to save revision queue:', error)
  }
}

export function addToReviewQueue(entry) {
  const queue = readReviewQueue()
  const exists = queue.some((item) => item.moduleId === entry.moduleId && item.questionId === entry.questionId)
  if (!exists) saveReviewQueue([...queue, { ...entry, addedAt: new Date().toISOString() }])
}

export function removeFromReviewQueue(moduleId, questionId) {
  saveReviewQueue(readReviewQueue().filter(
    (item) => !(item.moduleId === moduleId && item.questionId === questionId),
  ))
}
