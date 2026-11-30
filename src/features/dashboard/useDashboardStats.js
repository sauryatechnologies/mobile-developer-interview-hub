import { useEffect, useState } from 'react'
import { getDashboardStats } from './dashboardStats'

export default function useDashboardStats(selectedModuleId = 'all') {
  const [stats, setStats] = useState(() => getDashboardStats(selectedModuleId))

  useEffect(() => {
    const refresh = () => setStats(getDashboardStats(selectedModuleId))

    refresh()
    window.addEventListener('learning-data-updated', refresh)
    window.addEventListener('storage', refresh)

    return () => {
      window.removeEventListener('learning-data-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [selectedModuleId])

  return stats
}
