import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'mobile-interview-hub-bookmarks-v1'
const CHANGE_EVENT = 'learning-data-updated'

function readBookmarks() {
  if (typeof window === 'undefined') return []

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(readBookmarks)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
      window.dispatchEvent(new Event(CHANGE_EVENT))
    } catch (error) {
      console.error('Unable to save bookmarks:', error)
    }
  }, [bookmarks])

  useEffect(() => {
    const syncFromStorage = (event) => {
      if (event.key === STORAGE_KEY) setBookmarks(readBookmarks())
    }

    window.addEventListener('storage', syncFromStorage)
    return () => window.removeEventListener('storage', syncFromStorage)
  }, [])

  const toggleBookmark = useCallback((questionId) => {
    setBookmarks((previous) => (
      previous.includes(questionId)
        ? previous.filter((id) => id !== questionId)
        : [...previous, questionId]
    ))
  }, [])

  const isBookmarked = useCallback(
    (questionId) => bookmarks.includes(questionId),
    [bookmarks],
  )

  return { bookmarks, toggleBookmark, isBookmarked }
}
