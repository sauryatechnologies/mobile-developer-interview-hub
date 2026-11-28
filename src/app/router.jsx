
import {
  createBrowserRouter,
} from 'react-router-dom'

import AppLayout from '../components/layout/AppLayout'
import DashboardPage from '../features/dashboard/DashboardPage'

function PlaceholderPage({ title }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
      <h1 className="text-2xl font-bold text-white">
        {title}
      </h1>

      <p className="mt-3 text-slate-400">
        This module will be available in a future release.
      </p>
    </div>
  )
}

function DashboardWrapper() {
  return (
    <AppLayout>
      <DashboardPage
        onNavigate={(path) => {
          window.location.href = path
        }}
      />
    </AppLayout>
  )
}

function ModuleWrapper({ title }) {
  return (
    <AppLayout>
      <PlaceholderPage title={title} />
    </AppLayout>
  )
}

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <DashboardWrapper />,
    },
    {
      path: '/javascript',
      element: <ModuleWrapper title="JavaScript Fundamentals" />,
    },
    {
      path: '/react',
      element: <ModuleWrapper title="React Fundamentals" />,
    },
    {
      path: '/react-native',
      element: <ModuleWrapper title="React Native Fundamentals" />,
    },
    {
      path: '/settings',
      element: <ModuleWrapper title="Settings" />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)
