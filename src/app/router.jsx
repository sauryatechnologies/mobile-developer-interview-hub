import { createBrowserRouter } from 'react-router-dom'

import AppLayout from '../components/layout/AppLayout'
import DashboardPage from '../features/dashboard/DashboardPage'
import QuizPage from '../features/quiz/QuizPage'
import ModulePage from '../platforms/react-native/pages/ModulePage'
import QuestionDetailPage from '../platforms/react-native/pages/QuestionDetailPage'

function withLayout(element) {
  return <AppLayout>{element}</AppLayout>
}

export const router = createBrowserRouter(
  [
    { path: '/', element: withLayout(<DashboardPage />) },
    { path: '/javascript', element: withLayout(<ModulePage />) },
    {
      path: '/javascript/questions/:questionId',
      element: withLayout(<QuestionDetailPage />),
    },
    { path: '/javascript/practice', element: withLayout(<QuizPage />) },
  ],
  { basename: import.meta.env.BASE_URL },
)
