import { useEffect, useState } from 'react'
import { getDashboardStats } from './dashboardStats'

export default function useDashboardStats() {
  const [stats, setStats] = useState(getDashboardStats)

  useEffect(() => {
    const refresh = () => setStats(getDashboardStats())

    window.addEventListener('learning-data-updated', refresh)
    window.addEventListener('storage', refresh)

    return () => {
      window.removeEventListener('learning-data-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  return stats
}
