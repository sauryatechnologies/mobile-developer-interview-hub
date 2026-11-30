import { createBrowserRouter } from 'react-router-dom'

import AppLayout from '../components/layout/AppLayout'
import ComingSoonPage from '../components/common/ComingSoonPage'
import NotFoundPage from '../components/common/NotFoundPage'
import DashboardPage from '../features/dashboard/DashboardPage'
import QuizPage from '../features/quiz/QuizPage'
import ModulePage from '../platforms/react-native/pages/ModulePage'
import QuestionDetailPage from '../platforms/react-native/pages/QuestionDetailPage'
import ReactNativeModulePage from '../platforms/react-native/pages/ReactNativeModulePage'
import ReactNativeQuestionDetailPage from '../platforms/react-native/pages/ReactNativeQuestionDetailPage'
import ReactNativeQuizPage from '../features/quiz/ReactNativeQuizPage'
import InterviewModePage from '../features/interview/InterviewModePage'
import RevisionPage from '../features/revision/RevisionPage'
import BookmarksPage from '../features/bookmarks/BookmarksPage'
import StudyPlanPage from '../features/study/StudyPlanPage'
import SettingsPage from '../features/settings/SettingsPage'
import QuestionExplorerPage from '../features/explorer/QuestionExplorerPage'

import PlatformModulePage from '../platforms/shared/PlatformModulePage'
import PlatformQuestionDetailPage from '../platforms/shared/PlatformQuestionDetailPage'
import PlatformQuizPage from '../platforms/shared/PlatformQuizPage'
import { getPlatformById } from '../platforms/platformRegistry'

function withLayout(element) {
  return <AppLayout>{element}</AppLayout>
}

const typescriptEntry = getPlatformById('typescript-fundamentals')
const nativeIosEntry = getPlatformById('native-ios-fundamentals')
const androidEntry = getPlatformById('android-fundamentals')
const flutterEntry = getPlatformById('flutter-fundamentals')

export const router = createBrowserRouter(
  [
    { path: '/', element: withLayout(<DashboardPage />) },
    { path: '/interview', element: withLayout(<InterviewModePage />) },
    { path: '/revision', element: withLayout(<RevisionPage />) },
    { path: '/bookmarks', element: withLayout(<BookmarksPage />) },
    { path: '/study-plan', element: withLayout(<StudyPlanPage />) },
    { path: '/explore', element: withLayout(<QuestionExplorerPage />) },

    { path: '/javascript', element: withLayout(<ModulePage />) },
    { path: '/javascript/questions/:questionId', element: withLayout(<QuestionDetailPage />) },
    { path: '/javascript/practice', element: withLayout(<QuizPage />) },

    { path: '/typescript', element: withLayout(<PlatformModulePage entry={typescriptEntry} />) },
    { path: '/typescript/questions/:questionId', element: withLayout(<PlatformQuestionDetailPage moduleId="typescript-fundamentals" />) },
    { path: '/typescript/practice', element: withLayout(<PlatformQuizPage moduleId="typescript-fundamentals" />) },

    { path: '/react', element: withLayout(<ComingSoonPage />) },
    { path: '/react-native', element: withLayout(<ReactNativeModulePage />) },
    { path: '/react-native/questions/:questionId', element: withLayout(<ReactNativeQuestionDetailPage />) },
    { path: '/react-native/practice', element: withLayout(<ReactNativeQuizPage />) },

    { path: '/native-ios', element: withLayout(<PlatformModulePage entry={nativeIosEntry} />) },
    { path: '/native-ios/questions/:questionId', element: withLayout(<PlatformQuestionDetailPage moduleId="native-ios-fundamentals" />) },
    { path: '/native-ios/practice', element: withLayout(<PlatformQuizPage moduleId="native-ios-fundamentals" />) },

    { path: '/android', element: withLayout(<PlatformModulePage entry={androidEntry} />) },
    { path: '/android/questions/:questionId', element: withLayout(<PlatformQuestionDetailPage moduleId="android-fundamentals" />) },
    { path: '/android/practice', element: withLayout(<PlatformQuizPage moduleId="android-fundamentals" />) },

    { path: '/flutter', element: withLayout(<PlatformModulePage entry={flutterEntry} />) },
    { path: '/flutter/questions/:questionId', element: withLayout(<PlatformQuestionDetailPage moduleId="flutter-fundamentals" />) },
    { path: '/flutter/practice', element: withLayout(<PlatformQuizPage moduleId="flutter-fundamentals" />) },

    { path: '/settings', element: withLayout(<SettingsPage />) },
    { path: '/nodejs', element: withLayout(<ComingSoonPage />) },
    { path: '*', element: withLayout(<NotFoundPage />) },
  ],
  { basename: import.meta.env.BASE_URL },
)
