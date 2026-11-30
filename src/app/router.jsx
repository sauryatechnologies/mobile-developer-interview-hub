
import { createBrowserRouter } from 'react-router-dom'

import AppLayout from '../components/layout/AppLayout'
import ComingSoonPage from '../components/common/ComingSoonPage'

import DashboardPage from '../features/dashboard/DashboardPage'
import QuizPage from '../features/quiz/QuizPage'

import ModulePage from '../platforms/react-native/pages/ModulePage'
import QuestionDetailPage from '../platforms/react-native/pages/QuestionDetailPage'
import ReactNativeModulePage from '../platforms/react-native/pages/ReactNativeModulePage'
import ReactNativeQuestionDetailPage from '../platforms/react-native/pages/ReactNativeQuestionDetailPage'
import ReactNativeQuizPage from '../features/quiz/ReactNativeQuizPage'

function withLayout(element) {
  return <AppLayout>{element}</AppLayout>
}

export const router = createBrowserRouter(
  [
    // Dashboard
    {
      path: '/',
      element: withLayout(<DashboardPage />),
    },

    // JavaScript Learning
    {
      path: '/javascript',
      element: withLayout(<ModulePage />),
    },
    {
      path: '/javascript/questions/:questionId',
      element: withLayout(<QuestionDetailPage />),
    },
    {
      path: '/javascript/practice',
      element: withLayout(<QuizPage />),
    },

    // Coming Soon Pages
    {
      path: '/react',
      element: withLayout(<ComingSoonPage />),
    },
    {
      path: '/react-native',
      element: withLayout(<ReactNativeModulePage />),
    },
    {
      path: '/react-native/questions/:questionId',
      element: withLayout(<ReactNativeQuestionDetailPage />),
    },
    {
      path: '/react-native/practice',
      element: withLayout(<ReactNativeQuizPage />),
    },
    {
      path: '/settings',
      element: withLayout(<ComingSoonPage />),
    },
    {
      path: '/typescript',
      element: withLayout(<ComingSoonPage />),
    },
    {
      path: '/nodejs',
      element: withLayout(<ComingSoonPage />),
    },

    // Fallback for undefined routes
    {
      path: '*',
      element: withLayout(<ComingSoonPage />),
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)
