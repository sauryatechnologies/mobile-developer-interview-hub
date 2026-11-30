
import {
  LayoutDashboard,
  BookOpen,
  Code2,
  Smartphone,
  Layers3,
  Settings,
  Mic2,
  Bookmark,
  RotateCcw,
  CalendarCheck,
  Search,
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
  {
    title: 'Preparation',
    items: [
      { label: 'Question Explorer', icon: Search, path: '/explore' },
      { label: 'Interview Simulator', icon: Mic2, path: '/interview' },
      { label: 'Revision Center', icon: RotateCcw, path: '/revision' },
      { label: 'Bookmarks', icon: Bookmark, path: '/bookmarks' },
      { label: 'Study Plan', icon: CalendarCheck, path: '/study-plan' },
    ],
  },
]

export const settingsNavigationItem = {
  label: 'Settings',
  icon: Settings,
  path: '/settings',
}

