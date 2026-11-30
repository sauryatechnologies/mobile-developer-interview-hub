
import {
  LayoutDashboard,
  BookOpen,
  Code2,
  Smartphone,
  Layers3,
  Settings,
} from 'lucide-react'

import { dashboardModules } from '../../features/dashboard/dashboardStats'

const moduleIcons = {
  Code2,
  Smartphone,
  BookOpen,
  Layers3,
}

export const navigationSections = [
  {
    title: 'Overview',
    items: [
      {
        label: 'Dashboard',
        icon: LayoutDashboard,
        path: '/',
      },
    ],
  },
  {
    title: 'Learning',
    items: dashboardModules.map(({ module, route }) => ({
      label: module.title,
      icon: moduleIcons[module.icon] || BookOpen,
      path: route,
    })),
  },
]

export const settingsNavigationItem = {
  label: 'Settings',
  icon: Settings,
  path: '/settings',
}

